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
  assert.equal(tools.length, 14);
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

test('advertises the French invoice schema and reserves profile selection for XML generation', async (t) => {
  const client = await connectClient(t, () => {
    throw new Error('unexpected request');
  });
  const { tools } = await client.listTools();
  const xml = tools.find(({ name }) => name === 'generate_factur_x_xml').inputSchema;
  const pdf = tools.find(({ name }) => name === 'generate_factur_x_pdf').inputSchema;
  assert.deepEqual(xml.properties.profile.enum, ['MINIMUM', 'BASIC', 'EN16931']);
  assert.ok(!xml.required.includes('profile'));
  assert.equal(pdf.properties.profile, undefined);
  assert.deepEqual(pdf.properties.invoice, xml.properties.invoice);
  const seller = xml.properties.invoice.properties.seller.allOf[0].properties;
  assert.equal(seller.siren.pattern, '^[0-9]{9}$');
  assert.match(seller.siren.description, /0002/);
  assert.equal(seller.siret.pattern, '^[0-9]{14}$');
  assert.match(seller.siret.description, /0009/);
  const buyer = xml.properties.invoice.properties.buyer.allOf[0].properties;
  const scheme = new RegExp(buyer.electronicAddressSchemeId.pattern);
  assert.match('EM', scheme);
  assert.match('0225', scheme);
  assert.doesNotMatch('EMAIL', scheme);
  const validate = tools.find(({ name }) => name === 'validate_factur_x');
  assert.match(validate.description, /Factur-X 1\.0\.09.*FNFE-MPE BR-FR-CTC 1\.4\.0\.04 \(XP Z12-012 1\.4\)/);
});

test('advertises the Belgian XML contract and keeps credentials out of tool arguments', async (t) => {
  const client = await connectClient(t, () => {
    throw new Error('unexpected request');
  });
  const { tools } = await client.listTools();
  const generate = tools.find(({ name }) => name === 'generate_peppol_bis_xml');
  const invoice = generate.inputSchema.properties.invoice;
  assert.ok(invoice.required.includes('invoiceTypeCode'));
  assert.deepEqual(invoice.properties.invoiceTypeCode.enum, ['380', '381']);
  for (const party of ['seller', 'buyer']) {
    assert.ok(invoice.required.includes(party));
    const schema = invoice.properties[party].allOf[0];
    assert.ok(schema.required.includes('endpoint'));
    const endpoint = schema.properties.endpoint.allOf[0];
    assert.deepEqual(endpoint.required, ['schemeId', 'id']);
    assert.match(endpoint.properties.id.description, /10 digits for 0208 or BE plus 10 digits for 9925/);
  }
  assert.match(generate.description, /EndpointID.*modulo 97.*No Access Point/);
  for (const name of ['validate_peppol_bis', 'parse_peppol_bis']) {
    const tool = tools.find((tool) => tool.name === name);
    assert.deepEqual(tool.inputSchema.properties.contentType.enum, ['application/xml', 'text/xml']);
  }
  for (const tool of tools) {
    assert.match(tool.description, /real customer data or production API keys.*EUINVOICE_API_KEY/);
    assert.equal(tool.inputSchema.additionalProperties, false);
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

test('routes German operations and preserves input and output types', async (t) => {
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

test('generates Factur-X XML for each profile or the API default, and PDF without a profile', async (t) => {
  const calls = [];
  const client = await connectClient(t, async (url, init) => {
    calls.push({ url: new URL(url), init });
    const pdf = url.endsWith('/pdf');
    return new Response(pdf ? Buffer.from('%PDF-example') : '<invoice/>', {
      headers: {
        'Content-Type': pdf ? 'application/pdf' : 'application/xml',
        'X-Credits-Cost': pdf ? '2' : '1',
      },
    });
  });
  const invoice = {
    transactionCode: 'B2C',
    seller: { siren: '123456782', siret: '12345678200010' },
    buyer: {
      electronicAddressSchemeId: 'EM',
      electronicAddress: 'consumer@example.test',
    },
  };
  for (const profile of [undefined, 'MINIMUM', 'BASIC', 'EN16931']) {
    const response = await client.callTool({
      name: 'generate_factur_x_xml',
      arguments: profile ? { invoice, profile } : { invoice },
    });
    assert.equal(response.isError, false);
    const { url, init } = calls.at(-1);
    assert.equal(url.origin + url.pathname, 'https://euinvoiceapi.com/v1/markets/fr/invoices/generate/factur-x/xml');
    assert.equal(url.search, profile ? `?profile=${profile}` : '');
    assert.equal(init.headers['Content-Type'], 'application/json');
    assert.deepEqual(JSON.parse(init.body), invoice);
    assert.equal(data(response).data, '<invoice/>');
    assert.equal(data(response).creditsCost, '1');
  }
  const pdf = await client.callTool({
    name: 'generate_factur_x_pdf',
    arguments: { invoice },
  });
  assert.equal(pdf.isError, false);
  assert.equal(calls.at(-1).url.href, 'https://euinvoiceapi.com/v1/markets/fr/invoices/generate/factur-x/pdf');
  assert.deepEqual(JSON.parse(calls.at(-1).init.body), invoice);
  assert.equal(Buffer.from(data(pdf).data, 'base64').toString(), '%PDF-example');
  assert.equal(data(pdf).creditsCost, '2');

  for (const [name, profile] of [
    ['generate_factur_x_xml', 'EXTENDED'],
    ['generate_factur_x_pdf', 'EN16931'],
  ]) {
    const rejected = await client.callTool({ name, arguments: { invoice, profile } });
    assert.equal(rejected.isError, true);
  }
  assert.equal(calls.length, 5);
});

test('routes French document tools and preserves separate CII and PDF/A-3 results', async (t) => {
  const calls = [];
  const report = {
    profile: 'EN16931',
    inputFormat: 'pdf',
    valid: false,
    xmlValid: true,
    pdfA3Conformant: false,
    issues: [],
  };
  const parsed = { profile: 'MINIMUM', items: [] };
  const client = await connectClient(t, async (url, init) => {
    calls.push({ url, init });
    return Response.json(url.endsWith('/validate') ? report : parsed);
  });
  const validated = await client.callTool({
    name: 'validate_factur_x',
    arguments: { contentType: 'application/pdf', data: 'JVBERg==' },
  });
  assert.equal(validated.isError, false);
  assert.deepEqual(data(validated).data, report);
  assert.equal(calls[0].url, 'https://euinvoiceapi.com/v1/markets/fr/invoices/validate');
  assert.equal(calls[0].init.headers['Content-Type'], 'application/pdf');
  assert.equal(Buffer.from(calls[0].init.body).toString(), '%PDF');

  const parsedResponse = await client.callTool({
    name: 'parse_factur_x',
    arguments: { contentType: 'application/xml', data: '<invoice/>' },
  });
  assert.equal(parsedResponse.isError, false);
  assert.deepEqual(data(parsedResponse).data, parsed);
  assert.equal(calls[1].url, 'https://euinvoiceapi.com/v1/markets/fr/invoices/parse');
  assert.equal(calls[1].init.headers['Content-Type'], 'application/xml');
  assert.equal(calls[1].init.body, '<invoice/>');
});

test('generates either Belgian document type and validates or parses raw XML without accepting PDFs', async (t) => {
  const calls = [];
  const base = 'https://euinvoiceapi.com/v1/markets/be/invoices';
  const xml = '<CreditNote/>';
  const report = { valid: false, rulesetVersion: 'mock ruleset', issues: [] };
  const parsed = { invoiceTypeCode: '381', grandTotalAmount: 100 };
  const creditHeaders = { 'X-Credits-Cost': '1', 'X-Credits-Remaining': '99' };
  const client = await connectClient(t, async (url, init) => {
    calls.push({ url, init });
    if (url.endsWith('/generate/peppol-bis/xml')) {
      return new Response(xml, { headers: { ...creditHeaders, 'Content-Type': 'application/xml' } });
    }
    return Response.json(url.endsWith('/validate') ? report : parsed, { headers: creditHeaders });
  });
  for (const invoiceTypeCode of ['380', '381']) {
    const invoice = {
      invoiceTypeCode,
      seller: { endpoint: { schemeId: '0208', id: '0123456749' } },
      buyer: { endpoint: { schemeId: '9925', id: 'BE0123456848' } },
    };
    const generated = await client.callTool({ name: 'generate_peppol_bis_xml', arguments: { invoice } });
    assert.equal(generated.isError, false);
    const { url, init } = calls.at(-1);
    assert.equal(url, `${base}/generate/peppol-bis/xml`);
    assert.equal(init.headers['Content-Type'], 'application/json');
    assert.equal(init.headers['X-API-Key'], 'test-key');
    assert.deepEqual(JSON.parse(init.body), invoice);
    assert.deepEqual(data(generated), { data: xml, contentType: 'application/xml', creditsCost: '1', creditsRemaining: '99' });
  }
  for (const [action, contentType, expected] of [
    ['validate', 'application/xml', report],
    ['parse', 'text/xml', parsed],
  ]) {
    const name = `${action}_peppol_bis`;
    const response = await client.callTool({ name, arguments: { data: xml, contentType } });
    assert.equal(response.isError, false);
    assert.deepEqual(data(response).data, expected);
    assert.equal(data(response).creditsCost, '1');
    const { url, init } = calls.at(-1);
    assert.equal(url, `${base}/${action}`);
    assert.equal(init.headers['Content-Type'], contentType);
    assert.equal(init.body, xml);
    const rejected = await client.callTool({
      name,
      arguments: { contentType: 'application/pdf', data: 'JVBERg==' },
    });
    assert.equal(rejected.isError, true);
  }
  assert.equal(calls.length, 4);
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
