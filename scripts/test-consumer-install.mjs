import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const npmCli = process.env.npm_execpath;
if (!npmCli) throw new Error('Run this check with npm run test:consumer.');

const root = fileURLToPath(new URL('../', import.meta.url));
const consumer = await mkdtemp(resolve(tmpdir(), 'euinvoice-mcp-consumer-'));

function npm(args, cwd) {
  return execFileSync(process.execPath, [npmCli, ...args], { cwd, encoding: 'utf8' });
}

try {
  const [pack] = JSON.parse(npm(['pack', '--json', '--pack-destination', consumer], root));
  const files = pack.files.map(({ path }) => path);
  for (const required of ['dist/index.js', 'README.md', 'LICENSE']) {
    assert.ok(files.includes(required), `Missing packed file: ${required}`);
  }
  assert.ok(files.every((path) =>
    ['README.md', 'LICENSE', 'package.json', 'dist/index.js'].includes(path) ||
    /^dist\/(?:api|mcp)\/.+\.js$/.test(path),
  ));
  await writeFile(join(consumer, 'package.json'), '{"private":true}\n');
  npm(['install', '--ignore-scripts', '--no-audit', join(consumer, pack.filename)], consumer);
  const installed = join(consumer, 'node_modules', '@euinvoiceapi', 'mcp-server');
  const readme = await readFile(join(installed, 'README.md'), 'utf8');
  const setupExample = readme.match(/```json\n([\s\S]*?)\n```/)?.[1];
  assert.ok(setupExample, 'Missing MCP setup example in packed README');
  const setup = JSON.parse(setupExample);
  assert.equal(setup.mcpServers?.euinvoice?.args?.[1], `${pack.name}@${pack.version}`,
    'Packed README must pin the package version being released');

  const client = new Client({ name: 'npm-consumer-test', version: '1.0.0' });
  try {
    await client.connect(new StdioClientTransport({
      command: process.execPath,
      args: [npmCli, 'exec', '--offline', '--', 'euinvoice-api-mcp'],
      cwd: consumer,
      env: { EUINVOICE_API_KEY: 'synthetic-key' },
      stderr: 'inherit',
    }));
    assert.equal(client.getServerVersion()?.version, pack.version);
    const { tools } = await client.listTools();
    assert.equal(tools.length, 14);
    assert.ok(tools.some(({ name }) => name === 'validate_invoice'));
    assert.ok(tools.some(({ name }) => name === 'validate_factur_x'));
    assert.ok(tools.some(({ name }) => name === 'validate_peppol_bis'));
    console.log('Installed npm tarball and listed all 14 MCP tools over stdio.');
  } finally {
    await client.close();
  }
} finally {
  await rm(consumer, { recursive: true, force: true });
}
