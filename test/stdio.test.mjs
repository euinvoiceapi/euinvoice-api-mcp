import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const entrypoint = fileURLToPath(new URL('../dist/index.js', import.meta.url));

test('starts over stdio and lists tools without making API calls', async (t) => {
  const client = new Client({ name: 'stdio-test', version: '1.0.0' });
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [entrypoint],
    env: { EUINVOICE_API_KEY: 'synthetic-key' },
    stderr: 'pipe',
  });
  t.after(() => client.close());
  await client.connect(transport);
  assert.ok(
    (await client.listTools()).tools.some(
      ({ name }) => name === 'validate_invoice',
    ),
  );
});

test('reports invalid API key configuration on stderr, not stdout', () => {
  for (const key of ['', 'invalid\nkey']) {
    const processResult = spawnSync(process.execPath, [entrypoint], {
      env: { ...process.env, EUINVOICE_API_KEY: key },
      encoding: 'utf8',
      timeout: 5000,
    });
    assert.ifError(processResult.error);
    assert.equal(processResult.status, 1);
    assert.equal(processResult.stdout, '');
    assert.match(processResult.stderr, /Check EUINVOICE_API_KEY/);
  }
});
