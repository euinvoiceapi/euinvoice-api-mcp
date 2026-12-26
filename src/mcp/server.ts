import { readFileSync } from 'node:fs';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import type { Transport } from '@modelcontextprotocol/sdk/shared/transport.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import type { InvoiceApiClient, InvoiceRequest } from '../api/invoice-api.js';
import { documentTools } from './tools/document-tools.js';
import { generationTools } from './tools/generation-tools.js';
import {
  ToolInputError,
  type InvoiceToolHandler,
} from './tools/invoice-tool.js';

function toolResult(value: unknown, isError = false) {
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(value) }],
    isError,
  };
}

export class InvoiceMcpServer {
  private static readonly version = InvoiceMcpServer.readPackageVersion();
  private readonly server = new Server(
    { name: 'euinvoice-api-mcp', version: InvoiceMcpServer.version },
    { capabilities: { tools: {} } },
  );
  private readonly tools = new Map<string, InvoiceToolHandler>(
    [...documentTools, ...generationTools].map((tool) => [
      tool.definition.name,
      tool,
    ]),
  );
  private readonly apiClient: InvoiceApiClient;

  constructor(apiClient: InvoiceApiClient) {
    this.apiClient = apiClient;
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: Array.from(this.tools.values(), ({ definition }) => definition),
    }));
    this.server.setRequestHandler(CallToolRequestSchema, ({ params }) =>
      this.callTool(params.name, params.arguments),
    );
  }

  connect(transport: Transport): Promise<void> {
    return this.server.connect(transport);
  }

  private static readPackageVersion(): string {
    const { version } = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
    if (typeof version !== 'string' || !version) {
      throw new Error('MCP package.json must define a version.');
    }
    return version;
  }

  private async callTool(name: string, args: unknown) {
    const tool = this.tools.get(name);
    if (!tool) return toolResult({ error: 'Unknown tool.' }, true);

    let request: InvoiceRequest;
    try {
      request = tool.makeRequest(args);
    } catch (error) {
      if (!(error instanceof ToolInputError)) throw error;
      return toolResult({ error: error.message }, true);
    }

    const response = await this.apiClient.execute(request);
    return toolResult(response.value, !response.ok);
  }
}
