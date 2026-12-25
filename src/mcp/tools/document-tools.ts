import { z } from 'zod';
import type { InvoiceRequest } from '../../api/invoice-api.js';
import {
  InvoiceTool,
  ToolInputError,
  ruleset,
  withRuleset,
} from './invoice-tool.js';

const documentArgs = z.strictObject({
  contentType: z.enum(['application/xml', 'application/pdf']),
  data: z
    .string()
    .min(1)
    .describe(
      'Raw XML text, or standard base64-encoded PDF bytes for application/pdf.',
    ),
});

function documentRequest(
  market: InvoiceRequest['market'],
  path: string,
  { contentType, data }: z.output<typeof documentArgs>,
): InvoiceRequest {
  if (contentType === 'application/xml') {
    return { market, path, contentType, body: data, output: 'json' };
  }
  if (
    !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(
      data,
    )
  ) {
    throw new ToolInputError('PDF data must be valid padded base64.');
  }
  return {
    market,
    path,
    contentType,
    body: Uint8Array.from(Buffer.from(data, 'base64')),
    output: 'json',
  };
}

export const documentTools = [
  new InvoiceTool(
    'validate_invoice',
    'Validate XML or embedded PDF invoice XML. Returns valid=false for invalid invoices. Does not validate PDF/A or the visible PDF. Costs 1 credit.',
    documentArgs.extend({ ruleset }),
    (args) => documentRequest('de', withRuleset('/validate', args.ruleset), args),
  ),
  new InvoiceTool(
    'parse_invoice',
    'Parse XRechnung XML or embedded PDF invoice XML. Parsing does not validate the document. Costs 1 credit.',
    documentArgs,
    (args) => documentRequest('de', '/parse', args),
  ),
  new InvoiceTool(
    'parse_zugferd_en16931',
    'Parse ZUGFeRD EN 16931 CII XML or embedded PDF invoice XML. Parsing does not validate the document. Costs 1 credit.',
    documentArgs,
    (args) => documentRequest('de', '/parse/zugferd', args),
  ),
  new InvoiceTool(
    'validate_factur_x',
    'Validate Factur-X MINIMUM, BASIC or EN16931 CII XML or a hybrid PDF with factur-x.xml. Reports CII and PDF/A-3 results separately for PDF; does not compare the visible PDF to its XML. Only EN16931 is checked against FNFE-MPE BR-FR-CTC 1.4.0.04 (XP Z12-012 1.4). A completed check can return valid=false. Costs 1 credit.',
    documentArgs,
    (args) => documentRequest('fr', '/validate', args),
  ),
  new InvoiceTool(
    'parse_factur_x',
    'Parse declared fields from Factur-X MINIMUM, BASIC or EN16931 CII XML or a hybrid PDF with factur-x.xml. Does not recalculate amounts or replace validation. MINIMUM carries no lines. Costs 1 credit.',
    documentArgs,
    (args) => documentRequest('fr', '/parse', args),
  ),
];
