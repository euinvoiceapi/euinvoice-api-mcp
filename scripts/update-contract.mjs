import { readFile, writeFile } from 'node:fs/promises';

const response = await fetch('https://euinvoiceapi.com/openapi.json', {
  signal: AbortSignal.timeout(30_000),
});
if (!response.ok) throw new Error(`OpenAPI download failed: HTTP ${response.status}`);
const spec = await response.json();
const schemas = spec.components?.schemas;
if (!schemas) throw new Error('OpenAPI schemas are missing');

function resolve(value, stack = []) {
  if (Array.isArray(value)) return value.map((item) => resolve(item, stack));
  if (value === null || typeof value !== 'object') return value;
  if (value.$ref) {
    const prefix = '#/components/schemas/';
    if (!value.$ref.startsWith(prefix)) throw new Error(`Unsupported reference: ${value.$ref}`);
    const name = value.$ref.slice(prefix.length);
    if (!schemas[name] || stack.includes(name)) throw new Error(`Invalid or recursive schema: ${name}`);
    return resolve(schemas[name], [...stack, name]);
  }
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolve(item, stack)]));
}

const result = Object.fromEntries(
  ['InputInvoiceDto', 'InputZugferdInvoiceDto', 'InputZugferdAdvanceInvoiceDto', 'FacturXInputDto', 'PeppolInputDto'].map((name) => {
    if (!schemas[name]) throw new Error(`Missing schema: ${name}`);
    return [name, resolve(schemas[name], [name])];
  }),
);
const output = `// Generated from the public OpenAPI document. Run npm run contract:update to refresh.\nexport const invoiceSchemas = ${JSON.stringify(result, null, 2)} as const;\n`;
const target = new URL('../src/api/invoice-schemas.ts', import.meta.url);
if (process.argv.includes('--check')) {
  const current = await readFile(target, 'utf8');
  if (current.replace(/\r\n/g, '\n') !== output) {
    console.error('Public invoice input schemas differ. Run npm run contract:update and review the diff.');
    process.exitCode = 1;
  } else {
    console.log('Invoice input schemas match the public OpenAPI document.');
  }
} else {
  await writeFile(target, output);
  console.log('Updated invoice input schemas; review the changes before use.');
}
