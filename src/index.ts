#!/usr/bin/env node
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { InvoiceApiClient } from './api/invoice-api.js';
import { InvoiceMcpServer } from './mcp/server.js';

try {
  const apiClient = new InvoiceApiClient(process.env.EUINVOICE_API_KEY ?? '');
  const server = new InvoiceMcpServer(apiClient);
  await server.connect(new StdioServerTransport());
} catch {
  console.error(
    'Unable to start MCP server. Check EUINVOICE_API_KEY and the local configuration.',
  );
  process.exitCode = 1;
}
