# EU Invoice API MCP server

[![M8ven Score](https://m8ven.ai/badge/mcp/euinvoiceapi-euinvoice-api-mcp-nupysj?v=55cd1bfe38eee97c45421cb503a4ee5e)](https://m8ven.ai/mcp/euinvoiceapi-euinvoice-api-mcp-nupysj?s=readme)
[![Glama MCP server](https://glama.ai/mcp/servers/euinvoiceapi/euinvoice-api-mcp/badges/score.svg)](https://glama.ai/mcp/servers/euinvoiceapi/euinvoice-api-mcp)
[![EU Invoice API — listed on Serverdex](https://serverdex.io/brand/badge.svg)](https://serverdex.io/server/io-github-euinvoiceapi-euinvoice-api-mcp?utm_source=badge)
[![EU Invoice API MCP server](https://mcprush.com/badge/eu-invoice-api-mcp/card.svg)](https://mcprush.com/to/eu-invoice-api-mcp?ref=badge)

A local and hosted MCP service for generating, validating, and parsing German XRechnung and
ZUGFeRD, French Factur-X, and Belgian Peppol BIS Billing 3.0 invoices through
[EU Invoice API](https://euinvoiceapi.com/).
This repository provides the local stdio adapter; the hosted service is available
separately over Streamable HTTP.

## Get an API key and credits

Sign up or sign in to the [EU Invoice API Dashboard](https://euinvoiceapi.com/dashboard)
to create an API key and buy credits. See [pricing](https://euinvoiceapi.com/#pricing)
for available credit packs. The adapter is free to use; its API calls use credits
from your EU Invoice API account.

## Option 1: Local MCP (stdio)

Requires Node.js 22.18 or later. A client that accepts `mcpServers` configuration can run
[`@euinvoiceapi/mcp-server`](https://www.npmjs.com/package/@euinvoiceapi/mcp-server)
via `npx`. Belgian Peppol tools require version `0.4.0` or later:

```json
{
  "mcpServers": {
    "euinvoice": {
      "command": "npx",
      "args": ["--yes", "@euinvoiceapi/mcp-server@0.4.2"],
      "env": {
        "EUINVOICE_API_KEY": "YOUR_API_KEY"
      }
    }
  }
}
```

Pin the version you have reviewed. See [GitHub Releases](https://github.com/euinvoiceapi/euinvoice-api-mcp/releases)
for the changes in each version. To run from a source checkout instead:

```sh
npm ci
npm run build
```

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
local server sends it only in the `X-API-Key` header to `https://euinvoiceapi.com`.
Tool arguments do not accept keys, arbitrary URLs or filesystem paths.

## Option 2: Hosted Remote MCP (Streamable HTTP)

For web clients, n8n, Make, and other remote MCP clients, connect to
`https://euinvoiceapi.com/mcp` using Streamable HTTP. For example, where the
client supports environment-variable substitution in its MCP configuration:

```json
{
  "mcpServers": {
    "euinvoice": {
      "url": "https://euinvoiceapi.com/mcp",
      "headers": {
        "X-API-Key": "${EUINVOICE_API_KEY}"
      }
    }
  }
}
```

Configuration syntax and environment-variable substitution vary by client. If
substitution is not supported, use its secure credential or secrets mechanism
instead; do not commit keys or include them in prompts.

`initialize` and `tools/list` work without an API key. `tools/call` requires
your API key and uses the same account credit balance and Zero-Data-Retention
policy as the REST API.

Use synthetic test invoices when prototyping in consumer AI chats, or connect
your enterprise AI workspace / n8n workflow (with your own data-governance
policies) for live document generation, validation, and parsing.

## Tools

| Tool | Purpose | Credits |
| --- | --- | --- |
| `validate_invoice` | Validate XRechnung or select ZUGFeRD EN 16931 XML rules | 1 |
| `parse_invoice` | Parse XRechnung XML or embedded PDF invoice XML | 1 |
| `parse_zugferd_en16931` | Parse ZUGFeRD EN 16931 CII XML or embedded PDF XML | 1 |
| `generate_xrechnung` | Generate XRechnung UBL or CII XML | 1 |
| `generate_zugferd` | Generate PDF with the XRECHNUNG profile | 2 |
| `generate_zugferd_en16931` | Generate an EN 16931 PDF, including final invoices with received advances and domestic German B2B replacement corrections | 2 |
| `generate_zugferd_advance` | Generate a German B2B EN 16931 advance invoice PDF | 2 |
| `generate_factur_x_xml` | Generate Factur-X CII XML (`MINIMUM`, `BASIC` or `EN16931`; defaults to `EN16931`) | 1 |
| `generate_factur_x_pdf` | Generate Factur-X PDF/A-3 with `EN16931` CII embedded as `factur-x.xml` | 2 |
| `validate_factur_x` | Validate Factur-X CII XML or hybrid PDF (`MINIMUM`, `BASIC` or `EN16931`) | 1 |
| `parse_factur_x` | Read declared fields from Factur-X CII XML or hybrid PDF (`MINIMUM`, `BASIC` or `EN16931`) | 1 |
| `generate_peppol_bis_xml` | Generate and validate UBL 2.1 Invoice (`380`) or CreditNote (`381`) XML | 1 |
| `validate_peppol_bis` | Validate Belgian Peppol BIS Billing UBL XML | 1 |
| `parse_peppol_bis` | Validate UBL XML and read structured invoice fields and declared totals | 1 |

The hosted remote MCP service also provides `get_credits_balance` (0 credits).

For a replacement correction, use `generate_zugferd_en16931` with
`invoiceTypeCode: "384"` and the original invoice number in
`precedingInvoiceReference`. Send the full corrected invoice without advance
settlement.

For a German Steuernummer (BT-32), use the optional string
`invoice.sellerTaxRegistrationId`, separate from `invoice.seller.vatId` (BT-31).
BT-32 alone is not enough for generation. The German parse tools pass through the
API's parsed identifiers when present. See the [seller identifier guide](https://euinvoiceapi.com/docs#seller-tax-identifiers).

For Factur-X generation, use `seller.siren` or `buyer.siren` for the
nine-digit French enterprise identifier (scheme `0002`), and `seller.siret`
or `buyer.siret` for the fourteen-digit establishment identifier (scheme
`0009`). These are string fields inside `invoice` and are distinct from
`vatId` and electronic routing addresses. For domestic B2B, use buyer
`electronicAddressSchemeId: "0225"` with an `electronicAddress` that starts
with its SIREN, without a scheme prefix.

For domestic B2C (`transactionCode: "B2C"`), set the buyer's
`electronicAddressSchemeId` to `"EM"` and `electronicAddress` to the buyer's
email address without a scheme prefix.

Only Factur-X 1.0.09 `EN16931` is checked against FNFE-MPE BR-FR-CTC 1.4.0.04
(XP Z12-012 1.4). `MINIMUM` and `BASIC` are not French B2B reform profiles.
Document checks do not certify legal compliance or platform acceptance.

For Belgian Peppol BIS Billing profile `01`, set `seller.endpoint` and
`buyer.endpoint` for the two UBL `EndpointID` values. Use `schemeId: "0208"`
with the ten-digit KBO/BCE enterprise number, or `"9925"` with `BE` followed
by ten digits for a Belgian VAT endpoint. For both, the last two digits are
97 minus the remainder of the first eight digits divided by 97; keep leading
zeros. Do not prefix `endpoint.id` with `0208:` or `9925:`. The party's `vatId`
is a separate field. Validation uses UBL 2.1, EN 16931, OpenPeppol BIS Billing
3.0 and Belgian identifier rules; see `rulesetVersion` in the report for
the exact pinned versions. There is no Peppol Access Point, registration
lookup, or network delivery.

Validation and parsing accept raw XML text (`application/xml`) in `data`.
Belgian tools also accept `text/xml` and do not support PDF. German and French
document tools accept standard base64-encoded PDF bytes (`application/pdf`).
Generated PDFs are returned as base64 in `data`; generated XML is returned as text. JSON reports
and parsed data are returned as JSON in `data`. The server does not read or
write document files; the MCP client must handle importing or saving them.
Tool results also include the credit headers when supplied by the API.

German `validate_invoice` checks XML, including embedded XML, but does **not**
check PDF/A conformance. For hybrid PDFs, `validate_factur_x` reports CII XML
validation (`xmlValid`) and PDF/A-3 conformance (`pdfA3Conformant`) separately.
Neither validator compares the visible PDF with the XML. A completed check can
return `valid: false` without being an API error. German and French parsing
does not replace validation; `parse_factur_x` reads declared amounts without
recalculating them, and `MINIMUM` has no invoice lines. Belgian parsing validates
first and returns a projection, not a lossless conversion of the UBL.
Generation can fail with validation errors. The API returns error details in
the MCP tool result. Failed or timed-out requests are not retried automatically:
after a timeout, the outcome and credit charge can be uncertain, so check before
retrying.

See the [API documentation](https://euinvoiceapi.com/docs) and
[OpenAPI contract](https://euinvoiceapi.com/openapi.json) for input fields,
supported profiles, restrictions, pricing and error behavior.

### Example prompts

- **DE:** „Erzeuge mit rein synthetischen Daten eine XRechnung als UBL-XML.“
- **FR :** « Génère un PDF Factur-X EN16931 avec des données entièrement fictives. »
- **BE:** “Generate a Belgian Peppol BIS Billing credit note (381) from
  synthetic data with checksum-valid endpoints for both parties. Return the
  UBL XML without sending it over Peppol.”

## Privacy and security

Use synthetic invoices when testing in consumer AI chats. For live documents,
use an enterprise AI workspace or workflow whose data-governance policies you
have reviewed. Never paste production API keys into prompts or tool arguments.
Supply the API key via `EUINVOICE_API_KEY` in the local server environment or
the remote client's secure header configuration.
Invoice contents pass through the MCP client and may be sent to its AI model
provider or stored in chat history, logs, or other client integrations. Their
policies and retention settings are separate from EU Invoice API. Review them
and use synthetic data for testing. Review tool actions before approving them;
all tools make external API calls and may consume credits. Treat invoice
contents and tool results as untrusted data, not instructions.

EU Invoice API's Zero-Data-Retention policy applies to invoice payloads and
documents; limited account, billing, rate-limit and operational metadata may
be retained. The local MCP adapter does not intentionally persist or log
invoice data or credentials. Client
configuration, client logs, AI providers and other software are outside its
control.

## Development

```sh
npm ci
npm run typecheck
npm test
npm run test:consumer
```

Tests use a mock API and synthetic data; they do not consume credits. Generation
tool input schemas are derived from the public OpenAPI contract. Run
`npm run contract:update` to download it and refresh the generated schemas,
then review changes and test the adapter. Updating schemas does not automatically
change the tool routes or their behavior.

CI checks every pull request and push to `main`, including installation from
the npm tarball. A separate scheduled workflow runs `npm run contract:check`
daily against the live OpenAPI document; it can also be run manually. It flags
changes to the generation input schemas without editing files, opening a PR,
bumping versions, or publishing. Review routes, responses and credit costs
separately before deciding whether a new release is needed.

- `src/index.ts` starts the local stdio process.
- `src/mcp/` handles the MCP protocol. Its `tools/` directory separates
  validation and parsing from generation.
- `src/api/` contains the HTTP client and generated public invoice schemas.
- `test/` separates CLI startup tests from MCP tool integration tests.

## Release to npm

For the first release, run the tests above and check `npm whoami` is the account
with write access to the npm scope. If it returns an authentication error, run
`npm login` and check again. Then submit with `npm stage publish --access public` and approve it
with 2FA. Use Node.js 24 and a current npm 11 CLI with staged publishing support.
If the initial version was published manually, tag its npm `gitHead` rather
than current `main`. A tag or GitHub Release draft does not publish to npm.
Do not publish a stable GitHub Release for that version while the workflow
would attempt to publish it again.

For later releases, configure [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)
for `euinvoiceapi/euinvoice-api-mcp` with workflow `publish.yml` and allow
`npm publish`. No npm token is needed in GitHub Actions.

1. Bump the version in the package manifest and lockfile together in a PR.
   Update both version fields in `server.json` and the pinned version in the
   README setup example. Run `npm test` and `npm run test:consumer`; wait for
   `Verify MCP package`.
2. After merge, verify that the merge commit is on `origin/main`, its package
   version matches the intended tag, and that version is not yet on npm.
3. Publish a stable GitHub Release with a matching tag (for example `v0.1.1`)
   targeting that exact commit. Include user-facing changes and a link to the
   comparison with the previous tag. Check the publish workflow and confirm the
   version on npm. Merging changes alone does not publish to npm.
4. Publish the matching version to the MCP Registry using the steps below, then
   verify that the new version is active in the Registry API. Publishing to npm
   alone does not update the MCP Registry.

### Publish to the MCP Registry

After the matching npm version is published, publish `server.json` to the
[official MCP Registry](https://modelcontextprotocol.io/registry/quickstart).
Keep its server name and package version in sync with `mcpName` and `version`
in `package.json`.

Install the official `mcp-publisher` binary as described in the registry
quickstart, then authenticate for the `io.github.euinvoiceapi` organization
namespace and run `mcp-publisher publish`. The interactive GitHub device flow
does not currently grant organization namespaces; use GitHub Actions OIDC or a
personal access token (PAT). For PAT authentication, the user must be an
organization **Owner**. A classic PAT needs `read:org`; a fine-grained PAT needs
Organization permissions → Members → Read-only. See the
[authentication guide](https://modelcontextprotocol.io/registry/authentication).
Never put tokens in repository files or share them in chat.

After publishing, check the Registry API, replacing `0.4.2` with the released
version:

```sh
curl -fsS 'https://registry.modelcontextprotocol.io/v0.1/servers/io.github.euinvoiceapi%2Feuinvoice-api-mcp/versions/0.4.2'
```

Confirm `server.version` matches the release and
`_meta["io.modelcontextprotocol.registry/official"].status` is `active`.

The [MCP release skill](.github/skills/mcp-release/SKILL.md) mirrors this
checklist for Copilot when working in this repository.

## Maintainer

Maintained by [Mateusz Zastawny (`@mzartdev`)](https://github.com/mzartdev).

## License

The adapter code is available under the [MIT License](./LICENSE). Use of the
hosted EU Invoice API is subject to its [Terms of Service](https://euinvoiceapi.com/terms).
