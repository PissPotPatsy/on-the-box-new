// Puts the new On the Box into the repo. Run it from inside the repo folder.
//   node /tmp/otb/handover/apply.mjs check    says what changed on the site since the new version was made
//   node /tmp/otb/handover/apply.mjs apply    swaps the files in, on a branch, and checks every one arrived whole
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { rows } from './rows.mjs';

const BASE = '2cb4cd9e03d9ab193d74c97c3282cbdd4ed1e846';
const HERE = path.dirname(fileURLToPath(import.meta.url)), NEW = path.join(HERE, '../new-site');
const KEEP = ['site/SITE.md', 'site/manifest.json', 'site/deploy-manifest.json'];       // his publishing settings: never touched
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 });
const stop = m => { console.error('STOP: ' + m); process.exit(1); };
const lines = s => s.split('\0').filter(Boolean);
if (!fs.existsSync('.git')) stop('run this from the top folder of the on-the-box repo.');
if (!fs.existsSync('site/public/index.html')) stop('site/public/index.html is missing, so this does not look like the on-the-box repo.');

function changes() {
  const page = fs.readFileSync('site/public/index.html', 'utf8');
  if (page.includes('id="data" type="application/json"')) return { done: true };
  const was = JSON.parse(fs.readFileSync(path.join(HERE, 'base-rows.json'), 'utf8')), now = rows(page), list = [];
  for (const name of Object.keys(was)) {
    if (!now[name] || now[name].unreadable) { list.push(`${name}: could not be read, compare it by hand`); continue; }
    for (const k of Object.keys(now[name])) if (!(k in was[name])) list.push(`ADDED    ${name}  ${now[name][k]}`); else if (now[name][k] !== was[name][k]) list.push(`CHANGED  ${name}  ${now[name][k]}`);
    for (const k of Object.keys(was[name])) if (!(k in now[name])) list.push(`REMOVED  ${name}  ${k}`);
  }
  let files = null;
  try { files = git('diff', '--name-only', BASE, 'HEAD').split('\n').filter(f => f); } catch (e) { /* short history */ }
  return { list, files };
}

const mode = process.argv[2];
if (mode === 'check') {
  const c = changes();
  if (c.done) { console.log('The new version is already here. Nothing to do.'); process.exit(0); }
  console.log(c.list.length ? `${c.list.length} row changes since the new version was made. Carry each one over:\n` + c.list.join('\n') : 'No row has changed since the new version was made.');
  console.log(c.files === null ? `\nThe history here is short, so other files could not be compared. Run "git fetch --unshallow" and try again.` : c.files.length ? '\nOther files changed since then, read each diff:\n  ' + c.files.join('\n  ') : '\nNo other file has changed.');
} else if (mode === 'apply') {
  const branch = git('branch', '--show-current').trim();
  if (!branch || ['main', 'master'].includes(branch)) stop('make a branch first: git switch -c easier-on-the-box');
  if (git('status', '--porcelain', '--untracked-files=no').trim()) stop('there are unsaved changes. Commit or stash them first.');
  if (changes().done) stop('the new version is already here.');
  const list = fs.readFileSync(path.join(HERE, 'files.sha256'), 'utf8').trim().split('\n').map(l => [l.slice(0, 64), l.slice(66)]);
  const sum = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
  const bad = list.filter(([h, f]) => !fs.existsSync(path.join(NEW, f)) || sum(path.join(NEW, f)) !== h);
  if (bad.length) stop('the download is not complete, or is a different version: ' + bad.map(x => x[1]).join(', '));
  let added = [];
  try { added = lines(git('diff', '-z', '--name-only', '--diff-filter=A', BASE, 'HEAD')); } catch (e) { console.log('Short history: files he added lately cannot be told apart. They stay in git history.'); }
  const leave = new Set([...KEEP, ...added].filter(f => fs.existsSync(f)));
  for (const f of lines(git('ls-files', '-z'))) if (!leave.has(f)) fs.rmSync(f, { force: true });
  for (const [, f] of list) if (!leave.has(f)) { fs.mkdirSync(path.dirname(f) || '.', { recursive: true }); fs.copyFileSync(path.join(NEW, f), f); }
  const wrong = list.filter(([h, f]) => !leave.has(f) && sum(f) !== h);
  if (wrong.length) stop('these files did not copy: ' + wrong.map(x => x[1]).join(', '));
  git('add', '-A');
  console.log(`${list.length - KEEP.length} files are in place and checked. His publishing settings were left as they were.`);
  if (added.length) console.log('Added after the new version was made, and kept: ' + added.join(', '));
  console.log('Next: npm test && npm run check');
} else stop('say "check" or "apply".');
