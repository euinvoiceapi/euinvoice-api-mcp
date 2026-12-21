import { z } from 'zod';
import type { InvoiceRequest } from '../../api/invoice-api.js';
import { invoiceSchemas } from '../../api/invoice-schemas.js';
import { InvoiceTool, ruleset, withRuleset } from './invoice-tool.js';

const invoice = z.record(z.string(), z.unknown());
const invoiceArgs = z.strictObject({ invoice });
const ruledInvoiceArgs = invoiceArgs.extend({ ruleset });

function generationRequest(
  path: string,
  data: z.output<typeof invoice>,
  output: 'xml' | 'pdf',
): InvoiceRequest {
  return {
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
    (args) => generationRequest('/generate/zugferd', args.invoice, 'pdf'),
    invoiceSchemas.InputInvoiceDto,
  ),
  new InvoiceTool(
    'generate_zugferd_en16931',
    'Generate a ZUGFeRD EN 16931 PDF, including final invoices with received advances and domestic German B2B replacement corrections. Returns base64 PDF. Costs 2 credits.',
    ruledInvoiceArgs,
    (args) =>
      generationRequest(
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
        withRuleset('/generate/zugferd/en16931/advance', args.ruleset),
        args.invoice,
        'pdf',
      ),
    invoiceSchemas.InputZugferdAdvanceInvoiceDto,
  ),
];
