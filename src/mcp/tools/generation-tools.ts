import { z } from 'zod';
import type { InvoiceRequest } from '../../api/invoice-api.js';
import { invoiceSchemas } from '../../api/invoice-schemas.js';
import { InvoiceTool, ruleset, withRuleset } from './invoice-tool.js';

const invoice = z.record(z.string(), z.unknown());
const invoiceArgs = z.strictObject({ invoice });
const ruledInvoiceArgs = invoiceArgs.extend({ ruleset });
const facturXProfile = z
  .enum(['MINIMUM', 'BASIC', 'EN16931'])
  .optional()
  .describe('Factur-X XML profile. Omit for the API default, EN16931.');

function generationRequest(
  market: InvoiceRequest['market'],
  path: string,
  data: z.output<typeof invoice>,
  output: 'xml' | 'pdf',
): InvoiceRequest {
  return {
    market,
    path,
    contentType: 'application/json',
    body: JSON.stringify(data),
    output,
  };
}

export const generationTools = [
  new InvoiceTool(
    'generate_xrechnung',
    'Generate KoSIT-validated XRechnung XML from invoice data. Costs 1 credit.',
    invoiceArgs.extend({ syntax: z.enum(['ubl', 'cii']) }),
    (args) =>
      generationRequest(
        'de',
        `/generate/xrechnung?${new URLSearchParams({ syntax: args.syntax })}`,
        args.invoice,
        'xml',
      ),
    invoiceSchemas.InputInvoiceDto,
  ),
  new InvoiceTool(
    'generate_zugferd',
    'Generate a ZUGFeRD PDF with the XRECHNUNG profile. Returns base64 PDF. Costs 2 credits.',
    invoiceArgs,
    (args) => generationRequest('de', '/generate/zugferd', args.invoice, 'pdf'),
    invoiceSchemas.InputInvoiceDto,
  ),
  new InvoiceTool(
    'generate_zugferd_en16931',
    'Generate a ZUGFeRD EN 16931 PDF, including final invoices with received advances and domestic German B2B replacement corrections. Returns base64 PDF. Costs 2 credits.',
    ruledInvoiceArgs,
    (args) =>
      generationRequest(
        'de',
        withRuleset('/generate/zugferd/en16931', args.ruleset),
        args.invoice,
        'pdf',
      ),
    invoiceSchemas.InputZugferdInvoiceDto,
  ),
  new InvoiceTool(
    'generate_zugferd_advance',
    'Generate a German B2B EN 16931 advance invoice PDF. Returns base64 PDF. Costs 2 credits.',
    ruledInvoiceArgs,
    (args) =>
      generationRequest(
        'de',
        withRuleset('/generate/zugferd/en16931/advance', args.ruleset),
        args.invoice,
        'pdf',
      ),
    invoiceSchemas.InputZugferdAdvanceInvoiceDto,
  ),
  new InvoiceTool(
    'generate_factur_x_xml',
    'Generate Factur-X CII XML for MINIMUM, BASIC or EN16931. Only EN16931 is checked against FNFE-MPE BR-FR-CTC 1.4.0.04 (XP Z12-012 1.4). MINIMUM and BASIC are not French B2B reform profiles. Costs 1 credit.',
    invoiceArgs.extend({ profile: facturXProfile }),
    ({ invoice, profile }) =>
      generationRequest(
        'fr',
        profile
          ? `/generate/factur-x/xml?${new URLSearchParams({ profile })}`
          : '/generate/factur-x/xml',
        invoice,
        'xml',
      ),
    invoiceSchemas.FacturXInputDto,
  ),
  new InvoiceTool(
    'generate_factur_x_pdf',
    'Generate a Factur-X PDF/A-3 with the EN16931 CII invoice embedded as factur-x.xml. The CII is checked against FNFE-MPE BR-FR-CTC 1.4.0.04 (XP Z12-012 1.4). Returns base64 PDF. Costs 2 credits.',
    invoiceArgs,
    (args) =>
      generationRequest('fr', '/generate/factur-x/pdf', args.invoice, 'pdf'),
    invoiceSchemas.FacturXInputDto,
  ),
];
