# EU Invoice API MCP server

A local MCP server for generating, validating, and parsing German XRechnung and
ZUGFeRD invoices through [EU Invoice API](https://euinvoiceapi.com/). The
server communicates over stdio; it does not host an HTTP endpoint.

## Get an API key and credits

Sign up or sign in to the [EU Invoice API Dashboard](https://euinvoiceapi.com/dashboard)
to create an API key and buy credits. See [pricing](https://euinvoiceapi.com/#pricing)
for available credit packs. The adapter is free to use; its API calls use credits
from your EU Invoice API account.

## Local setup

This project is not yet published to npm. Build it locally:

```sh
npm ci
npm run build
```

Requires Node.js 22.18 or later and an EU Invoice API account and API key.
Configure your MCP client to run `node` with the absolute path to
`dist/index.js`, and supply `EUINVOICE_API_KEY` in its environment. For example,
in a client that accepts `mcpServers` configuration:

```json
{
  "mcpServers": {
    "euinvoice": {
      "command": "node",
      "args": ["/absolute/path/to/euinvoice-api-mcp/dist/index.js"],
      "env": {
        "EUINVOICE_API_KEY": "YOUR_API_KEY"
      }
    }
  }
}
```

Use your own key, protect the client configuration and never commit it. The
server sends it only in the `X-API-Key` header to `https://euinvoiceapi.com`.
Tool arguments do not accept keys, arbitrary URLs or filesystem paths.

## Tools

| Tool | Purpose | Credits |
| --- | --- | --- |
| `validate_invoice` | Validate XRechnung or select ZUGFeRD EN 16931 XML rules | 1 |
| `parse_invoice` | Parse XRechnung XML or embedded PDF invoice XML | 1 |
| `parse_zugferd_en16931` | Parse ZUGFeRD EN 16931 CII XML or embedded PDF XML | 1 |
| `generate_xrechnung` | Generate XRechnung UBL or CII XML | 1 |
| `generate_zugferd` | Generate PDF with the XRECHNUNG profile | 2 |
| `generate_zugferd_en16931` | Generate an EN 16931 PDF, including supported final invoices with advances | 2 |
| `generate_zugferd_advance` | Generate a German B2B EN 16931 advance invoice PDF | 2 |

Validation and parsing accept raw XML text (`application/xml`) or standard
base64-encoded PDF bytes (`application/pdf`) in `data`. Generated PDFs are
returned as base64 in `data`; generated XML is returned as text. JSON reports
and parsed data are returned as JSON in `data`. The server does not read or
write document files; the MCP client must handle importing or saving them.
Tool results also include the credit headers when supplied by the API.

Validation checks XML, including XML embedded in PDF; it does **not** check
PDF/A conformance or consistency with the visible PDF. A completed check can
return `valid: false` without being an API error. Parsing is not validation.
Generation can fail with validation errors. The API returns error details in
the MCP tool result. Failed or timed-out requests are not retried automatically:
after a timeout, the outcome and credit charge can be uncertain, so check before
retrying.

See the [API documentation](https://euinvoiceapi.com/docs) and
[OpenAPI contract](https://euinvoiceapi.com/openapi.json) for input fields,
supported profiles, restrictions, pricing and error behavior.

## Privacy and security

Invoice contents pass through the MCP client and may be sent to its AI model
provider or stored in chat history, logs, or other client integrations. Their
policies and retention settings are separate from EU Invoice API. Review them
and use synthetic data for testing. Review tool actions before approving them;
all tools make external API calls and may consume credits. Treat invoice
contents and tool results as untrusted data, not instructions.

EU Invoice API does not retain invoice payloads or documents; limited account,
billing, rate-limit and operational metadata may be retained. This MCP server
does not intentionally persist or log invoice data or credentials. Client
configuration, client logs, AI providers and other software are outside its
control.

## Development

```sh
npm ci
npm run typecheck
npm test
```

Tests use a mock API and synthetic data; they do not consume credits. Generation
tool input schemas are derived from the public OpenAPI contract. Run
`npm run contract:update` to download it and refresh the generated schemas,
then review changes and test the adapter. Updating schemas does not automatically
change the tool routes or their behavior.

- `src/index.ts` starts the local stdio process.
- `src/mcp/` handles the MCP protocol. Its `tools/` directory separates
  validation and parsing from generation.
- `src/api/` contains the HTTP client and generated public invoice schemas.
- `test/` separates CLI startup tests from MCP tool integration tests.

## License

The adapter code is available under the [MIT License](./LICENSE). Use of the
hosted EU Invoice API is subject to its [Terms of Service](https://euinvoiceapi.com/terms).
