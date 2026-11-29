// Verify the exact files copied into Docker's runtime stage, without a Docker daemon.
// Run with the same Node version used to install better-sqlite3 (see .nvmrc).
import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, readdir, rm, symlink, unlink } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const temporaryRoot = path.resolve(tmpdir());
const runtime = await mkdtemp(path.join(temporaryRoot, 'sidg-runtime-'));
const dockerfile = await readFile(path.join(root, 'Dockerfile'), 'utf8');
const runtimeStage = dockerfile.split(/FROM .* AS runtime/i)[1];
assert.ok(runtimeStage, 'Dockerfile must have a runtime stage');
let server;
let linked = false;
let logs = '';
try {
  for (const name of (await readdir(root)).filter(name => /^package.*\.json$/.test(name))) {
    await cp(path.join(root, name), path.join(runtime, name));
  }
  const copies = [...runtimeStage.matchAll(/^COPY --from=build \/app\/([^\s]+) \.\/([^\s]+)\s*$/gm)];
  assert.ok(copies.length, 'No runtime copy instructions found');
  for (const [, source, destination] of copies) {
    assert.ok(!source.includes('..') && !destination.includes('..'), 'Unsafe runtime copy');
    const target = path.join(runtime, destination);
    if (source === 'node_modules') {
      await symlink(path.join(root, source), target, process.platform === 'win32' ? 'junction' : 'dir');
      linked = true;
    } else await cp(path.join(root, source), target, { recursive: true });
  }
  const probe = createServer();
  await new Promise(resolve => probe.listen(0, '127.0.0.1', resolve));
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  const base = `http://localhost:${port}`;
  server = spawn(process.execPath, ['--import', 'tsx', 'server.ts'], {
    cwd: runtime, env: { ...process.env, NODE_ENV: 'production', PORT: String(port) },
    windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'],
  });
  server.stdout.on('data', data => { logs += data.toString(); });
  server.stderr.on('data', data => { logs += data.toString(); });
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error(`Runtime did not start.\n${logs}`)), 20000);
    const interval = setInterval(() => {
      if (logs.includes(`Server running on ${base}`)) { clearTimeout(timeout); clearInterval(interval); resolve(); }
    }, 100);
    server.once('error', error => { clearTimeout(timeout); clearInterval(interval); reject(error); });
    server.once('exit', code => { clearTimeout(timeout); clearInterval(interval); reject(new Error(`Runtime exited with ${code}.\n${logs}`)); });
  });
  await new Promise((resolve, reject) => {
    const smoke = spawn(process.execPath, [path.join(root, 'scripts/smoke.mjs'), base], { cwd: runtime, windowsHide: true, stdio: 'inherit' });
    smoke.once('error', reject);
    smoke.once('exit', code => code === 0 ? resolve() : reject(new Error(`Smoke test exited with ${code}`)));
  });
  console.log('PASS: production server started from the Docker runtime file layout, including transitive content imports.');
} finally {
  if (server && server.exitCode === null) {
    server.kill();
    await new Promise(resolve => { server.once('exit', resolve); setTimeout(resolve, 3000); });
  }
  // Unlink the dependency junction first so cleanup cannot traverse into the checkout.
  if (linked) await unlink(path.join(runtime, 'node_modules'));
  assert.equal(path.dirname(path.resolve(runtime)), temporaryRoot);
  assert.ok(path.basename(runtime).startsWith('sidg-runtime-'));
  await rm(runtime, { recursive: true, force: true });
}
