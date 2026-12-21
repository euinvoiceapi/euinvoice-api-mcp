import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { InvoiceApiClient } from '../dist/api/invoice-api.js';
import { InvoiceMcpServer } from '../dist/mcp/server.js';

async function connectClient(t, fetchApi) {
  const server = new InvoiceMcpServer(
    new InvoiceApiClient('test-key', fetchApi),
  );
  const client = new Client({ name: 'test', version: '1.0.0' });
  const [clientTransport, serverTransport] =
    InMemoryTransport.createLinkedPair();
  t.after(() => client.close());
  await server.connect(serverTransport);
  await client.connect(clientTransport);
  return client;
}

function data(result) {
  return JSON.parse(result.content[0].text);
}

test('advertises all invoice tools with complete generation schemas', async (t) => {
  const client = await connectClient(t, () => {
    throw new Error('unexpected request');
  });
  const { tools } = await client.listTools();
  assert.equal(tools.length, 7);
  const generate = tools.find((tool) => tool.name === 'generate_xrechnung');
  assert.ok(generate.inputSchema.properties.invoice.properties.seller);
  assert.ok(
    generate.inputSchema.properties.invoice.required.includes('buyerReference'),
  );
  assert.equal(generate.annotations.readOnlyHint, false);
  for (const name of [
    'generate_xrechnung',
    'generate_zugferd',
    'generate_zugferd_en16931',
    'generate_zugferd_advance',
  ]) {
    const invoice = tools.find((tool) => tool.name === name).inputSchema.properties.invoice;
    assert.equal(invoice.properties.sellerTaxRegistrationId?.type, 'string', name);
    assert.ok(!invoice.required.includes('sellerTaxRegistrationId'), name);
  }
});

test('advertises replacement corrections only for ZUGFeRD EN 16931', async (t) => {
  const client = await connectClient(t, () => {
    throw new Error('unexpected request');
  });
  const { tools } = await client.listTools();
  const invoiceProperties = (name) =>
    tools.find((tool) => tool.name === name).inputSchema.properties.invoice
      .properties;

  const en16931 = invoiceProperties('generate_zugferd_en16931');
  assert.ok(en16931.invoiceTypeCode.enum.includes('384'));
  assert.match(en16931.precedingInvoiceReference.description, /original invoice number/);
  for (const name of [
    'generate_xrechnung',
    'generate_zugferd',
    'generate_zugferd_advance',
  ]) {
    assert.ok(!invoiceProperties(name).invoiceTypeCode?.enum?.includes('384'), name);
  }
});

test('routes all operations and preserves input and output types', async (t) => {
  const calls = [];
  const fetchApi = async (url, init) => {
    calls.push({ url, init });
    const pdf = url.includes('/generate/zugferd');
    const xml = url.includes('/generate/xrechnung');
    return new Response(
      pdf
        ? Buffer.from('%PDF-example')
        : xml
          ? '<invoice/>'
          : JSON.stringify({ valid: false }),
      {
        status: 200,
        headers: {
          'Content-Type': pdf
            ? 'application/pdf'
            : xml
              ? 'text/xml; charset=utf-8'
              : 'application/json',
          'X-Credits-Cost': pdf ? '2' : '1',
          'X-Credits-Remaining': '98',
        },
      },
    );
  };
  const client = await connectClient(t, fetchApi);
  const cases = [
    [
      'validate_invoice',
      {
        contentType: 'application/xml',
        data: '<invoice/>',
        ruleset: 'zugferd-2.6',
      },
      '/validate?ruleset=zugferd-2.6',
    ],
    [
      'parse_invoice',
      { contentType: 'application/pdf', data: 'JVBERg==' },
      '/parse',
    ],
    [
      'parse_zugferd_en16931',
      { contentType: 'application/xml', data: '<invoice/>' },
      '/parse/zugferd',
    ],
    [
      'generate_xrechnung',
      { syntax: 'cii', invoice: { invoiceNumber: 'SYNTHETIC' } },
      '/generate/xrechnung?syntax=cii',
    ],
    ['generate_zugferd', { invoice: {} }, '/generate/zugferd'],
    [
      'generate_zugferd_en16931',
      {
        invoice: {
          invoiceTypeCode: '384',
          invoiceNumber: 'SYNTHETIC-CORRECTION',
          precedingInvoiceReference: 'SYNTHETIC-ORIGINAL',
          seller: { vatId: 'DE123456789' },
          sellerTaxRegistrationId: '012/345/67890',
        },
        ruleset: 'zugferd-2.5.2',
      },
      '/generate/zugferd/en16931?ruleset=zugferd-2.5.2',
    ],
    [
      'generate_zugferd_advance',
      { invoice: {} },
      '/generate/zugferd/en16931/advance',
    ],
  ];
  for (const [name, args, suffix] of cases) {
    const response = await client.callTool({ name, arguments: args });
    assert.equal(response.isError, false);
    const call = calls.at(-1);
    assert.equal(
      call.url,
      `https://euinvoiceapi.com/v1/markets/de/invoices${suffix}`,
    );
    assert.equal(call.init.headers['X-API-Key'], 'test-key');
    assert.equal(call.init.redirect, 'error');
    assert.equal(data(response).creditsRemaining, '98');
    if (name === 'validate_invoice')
      assert.equal(data(response).data.valid, false);
    if (name === 'parse_invoice')
      assert.equal(Buffer.from(call.init.body).toString(), '%PDF');
    if (name === 'generate_xrechnung')
      assert.equal(data(response).data, '<invoice/>');
    if (name === 'generate_zugferd_en16931')
      assert.deepEqual(JSON.parse(call.init.body), args.invoice);
    if (name === 'generate_zugferd')
      assert.equal(
        Buffer.from(data(response).data, 'base64').toString(),
        '%PDF-example',
      );
  }
  assert.equal(calls.length, 7);
});

test('invalid input and API failures are explicit and never automatically retried', async (t) => {
  let calls = 0;
  const client = await connectClient(t, async () => {
    calls++;
    return Response.json(
      { code: 'INVOICE_VALIDATION_FAILED', details: [{ code: 'BR-01' }] },
      { status: 400 },
    );
  });
  const invalid = await client.callTool({
    name: 'parse_invoice',
    arguments: { contentType: 'application/pdf', data: 'not-base64' },
  });
  assert.equal(invalid.isError, true);
  assert.equal(calls, 0);
  const failed = await client.callTool({
    name: 'generate_zugferd',
    arguments: { invoice: {} },
  });
  assert.equal(failed.isError, true);
  assert.equal(data(failed).status, 400);
  assert.equal(data(failed).details.code, 'INVOICE_VALIDATION_FAILED');
  assert.equal(calls, 1);
});

test('network failures report uncertain outcomes without disclosing error details', async (t) => {
  let calls = 0;
  const client = await connectClient(t, async () => {
    calls++;
    throw new Error('secret invoice data');
  });
  const response = await client.callTool({
    name: 'validate_invoice',
    arguments: { contentType: 'application/xml', data: '<invoice/>' },
  });
  assert.equal(response.isError, true);
  assert.match(data(response).error, /uncertain/);
  assert.doesNotMatch(JSON.stringify(response), /secret invoice data/);
  assert.equal(calls, 1);
});

test('rejects an HTML response instead of reporting a generated PDF', async (t) => {
  const client = await connectClient(
    t,
    async () =>
      new Response('<html>Unexpected response</html>', {
        headers: { 'Content-Type': 'text/html' },
      }),
  );
  const response = await client.callTool({
    name: 'generate_zugferd',
    arguments: { invoice: {} },
  });
  assert.equal(response.isError, true);
  assert.match(data(response).error, /Unexpected API response content type/);
  assert.doesNotMatch(JSON.stringify(response), /<html>/);
});
