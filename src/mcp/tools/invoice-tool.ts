import type { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';
import type { InvoiceRequest } from '../../api/invoice-api.js';
import type { invoiceSchemas } from '../../api/invoice-schemas.js';

export const ruleset = z
  .enum(['zugferd-2.5.2', 'zugferd-2.6'])
  .optional()
  .describe('Optional ZUGFeRD EN 16931 ruleset; omit for the API default.');
export interface InvoiceToolHandler {
  readonly definition: Tool;
  makeRequest(args: unknown): InvoiceRequest;
}

export class ToolInputError extends Error {}

export class InvoiceTool<
  Schema extends z.ZodObject,
> implements InvoiceToolHandler {
  private static readonly privacyWarning =
    'Use synthetic invoice data only. Never send real customer data or production API keys in prompts or tool arguments. Configure EUINVOICE_API_KEY in the local server environment.';
  readonly definition: Tool;
  private readonly schema: Schema;
  private readonly mapRequest: (args: z.output<Schema>) => InvoiceRequest;

  constructor(
    name: string,
    description: string,
    schema: Schema,
    mapRequest: (args: z.output<Schema>) => InvoiceRequest,
    publishedInvoiceSchema?: (typeof invoiceSchemas)[keyof typeof invoiceSchemas],
  ) {
    this.schema = schema;
    this.mapRequest = mapRequest;
    const { $schema, properties, ...inputSchema } = z.toJSONSchema(schema);
    const objectProperties = Object.fromEntries(
      Object.entries(properties ?? {}).map(([key, value]) => [
        key,
        typeof value === 'boolean' ? (value ? {} : { not: {} }) : value,
      ]),
    );
    this.definition = {
      name,
      description: `${description} ${InvoiceTool.privacyWarning}`,
      inputSchema: {
        ...inputSchema,
        type: 'object',
        properties: publishedInvoiceSchema
          ? { ...objectProperties, invoice: publishedInvoiceSchema }
          : objectProperties,
      },
      annotations: {
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: false,
        openWorldHint: true,
      },
    };
  }

  makeRequest(args: unknown): InvoiceRequest {
    const parsed = this.schema.safeParse(args);
    if (!parsed.success) throw new ToolInputError('Invalid tool arguments.');
    return this.mapRequest(parsed.data);
  }
}

export function withRuleset(
  path: string,
  value: z.output<typeof ruleset>,
): string {
  return value ? `${path}?${new URLSearchParams({ ruleset: value })}` : path;
}
