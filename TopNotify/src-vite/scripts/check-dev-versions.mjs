import { existsSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

// Development runs on Bun. Node and npm constraints apply to their own tooling.
const root = resolve(import.meta.dir, '..');
const pins = new Map();
const ranges = new Set();
const read = file => readFileSync(file, 'utf8').trim();
for (const dir of new Set([root, process.cwd()])) {
  const file = join(dir, 'package.json');
  const pkg = JSON.parse(read(file));
  if (pkg.packageManager?.startsWith('bun@')) {
    pins.set(relative(root, file), pkg.packageManager.slice(4).split('+')[0]);
  }
  if (pkg.engines?.bun) ranges.add(pkg.engines.bun);
  const pin = join(dir, '.bun-version');
  if (existsSync(pin)) pins.set(relative(root, pin), read(pin).replace(/^v/, ''));
  const asdf = join(dir, '.tool-versions');
  if (existsSync(asdf)) {
    const version = read(asdf).match(/^bun\s+(\S+)/m)?.[1];
    if (version) pins.set(relative(root, asdf), version);
  }
}
const [version] = pins.values();
if (!/^\d+\.\d+\.\d+$/.test(version) || new Set(pins.values()).size !== 1 ||
    ![...ranges].every(range => Bun.semver.satisfies(version, range))) {
  console.error('[predev] Arranque cancelado. Revisa las versiones de Bun en packageManager, engines y los archivos de versión:', Object.fromEntries(pins), [...ranges]);
  process.exit(1);
}
if (Bun.version !== version) {
  console.error('[predev] Arranque cancelado. Bun detectado ' + Bun.version + ', requerido ' + version + '.');
  console.error(process.platform === 'win32'
    ? 'iex "& {$(irm https://bun.com/install.ps1)} -Version ' + version + '"'
    : 'curl -fsSL https://bun.com/install | bash -s "bun-v' + version + '"');
  process.exit(1);
}
