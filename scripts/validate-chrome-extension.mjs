import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const extensionRoot = path.join(root, 'chrome-extension');
const fail = (message) => { console.error('FAIL:', message); process.exitCode = 1; };
const read = (relative) => fs.readFileSync(path.join(extensionRoot, relative), 'utf8');
const exists = (relative) => fs.existsSync(path.join(extensionRoot, relative));

const manifest = JSON.parse(read('manifest.json'));
if (manifest.manifest_version !== 3) fail('manifest_version deve ser 3.');
if (manifest.action?.default_popup !== 'popup.html') fail('action.default_popup deve apontar para popup.html.');
if (manifest.version !== '0.1.0') console.warn('WARN: revise a versão antes de publicar na Chrome Web Store.');
if (JSON.stringify(manifest.host_permissions) !== JSON.stringify(['https://www.zapgame.com.br/*'])) {
  fail('A extensão deve manter a permissão de host limitada ao Zap Game.');
}
if (manifest.permissions?.length) fail('Não adicione permissões de API sem justificativa.');
if (!manifest.content_security_policy?.extension_pages?.includes("script-src 'self'")) {
  fail("CSP deve manter script-src 'self'.");
}

const required = [
  'popup.html', 'popup.css', 'popup.js',
  'offline.html', 'offline.css', 'offline.js',
  ...Object.values(manifest.icons ?? {}),
];
for (const file of required) if (!exists(file)) fail('Arquivo referenciado ausente: ' + file);

for (const htmlFile of ['popup.html', 'offline.html']) {
  const html = read(htmlFile);
  for (const [, ref] of html.matchAll(/(?:src|href)=["']([^"']+)["']/gi)) {
    if (/^(?:https?:|data:|#|mailto:)/i.test(ref)) continue;
    if (!exists(ref)) fail(`${htmlFile} aponta para arquivo inexistente: ${ref}`);
  }
  const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]));
  const jsFile = htmlFile === 'popup.html' ? 'popup.js' : 'offline.js';
  const js = read(jsFile);
  for (const [, id] of js.matchAll(/\$\(["']([A-Za-z0-9_-]+)["']\)/g)) {
    if (!ids.has(id)) fail(`${jsFile} consulta o ID inexistente #${id}.`);
  }
  if (/<script[^>]+src=["']https?:\/\//i.test(html)) fail(`${htmlFile} não pode carregar JavaScript remoto.`);
}

for (const jsFile of ['popup.js', 'offline.js']) {
  const result = spawnSync(process.execPath, ['--check', path.join(extensionRoot, jsFile)], { encoding: 'utf8' });
  if (result.status !== 0) fail(`${jsFile}: ${result.stderr || result.stdout}`);
  const source = read(jsFile);
  if (/\beval\s*\(|\bnew\s+Function\s*\(|importScripts\s*\(/.test(source)) {
    fail(`${jsFile} contém execução dinâmica/remota que não é permitida.`);
  }
}

console.log('Zap Game Chrome extension: validação estrutural concluída.');
