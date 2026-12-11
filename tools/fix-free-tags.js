#!/usr/bin/env node
// Add "— free" / "— gratis" to the seven free rows that lacked it, and
// translate the English note in the Spanish Babestation name.
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'files', 'index.html');
let html = fs.readFileSync(src, 'utf8');

const edits = [
  // English CHANNELS rows
  ['"BBC iPlayer (free) · Freeview 1 · Freely 1 · Sky · Virgin"', '"BBC iPlayer (free) · Freeview 1 · Freely 1 · Sky · Virgin — free"'],
  ['"BBC iPlayer (free) · Freeview 2 · Freely 2 · Sky · Virgin"', '"BBC iPlayer (free) · Freeview 2 · Freely 2 · Sky · Virgin — free"'],
  ['"ITVX (free) · Freeview 3 · Freely 3 · Sky · Virgin"', '"ITVX (free) · Freeview 3 · Freely 3 · Sky · Virgin — free"'],
  ['"ITVX (free) · Freeview 6 · Freely 6 · Sky · Virgin"', '"ITVX (free) · Freeview 6 · Freely 6 · Sky · Virgin — free"'],
  ['"Channel 4 app (free) · Freeview 4 (7 in Wales) · Freely 4 (8 in Wales) · Sky · Virgin"', '"Channel 4 app (free) · Freeview 4 (7 in Wales) · Freely 4 (8 in Wales) · Sky · Virgin — free"'],
  ['"Channel 4 app (free) · Freeview 13 · Freely 13 · Sky · Virgin"', '"Channel 4 app (free) · Freeview 13 · Freely 13 · Sky · Virgin — free"'],
  ['"Channel 4 app (free) · Freeview 14 · Freely 14"', '"Channel 4 app (free) · Freeview 14 · Freely 14 — free"'],
  // Spanish CH_ES rows
  ['"BBC iPlayer (gratis) · Freeview 1 · Freely 1 · Sky · Virgin"', '"BBC iPlayer (gratis) · Freeview 1 · Freely 1 · Sky · Virgin — gratis"'],
  ['"BBC iPlayer (gratis) · Freeview 2 · Freely 2 · Sky · Virgin"', '"BBC iPlayer (gratis) · Freeview 2 · Freely 2 · Sky · Virgin — gratis"'],
  ['"ITVX (gratis) · Freeview 3 · Freely 3 · Sky · Virgin"', '"ITVX (gratis) · Freeview 3 · Freely 3 · Sky · Virgin — gratis"'],
  ['"ITVX (gratis) · Freeview 6 · Freely 6 · Sky · Virgin"', '"ITVX (gratis) · Freeview 6 · Freely 6 · Sky · Virgin — gratis"'],
  ['"app de Channel 4 (gratis) · Freeview 4 (7 en Gales) · Freely 4 (8 en Gales) · Sky · Virgin"', '"app de Channel 4 (gratis) · Freeview 4 (7 en Gales) · Freely 4 (8 en Gales) · Sky · Virgin — gratis"'],
  ['"app de Channel 4 (gratis) · Freeview 13 · Freely 13 · Sky · Virgin"', '"app de Channel 4 (gratis) · Freeview 13 · Freely 13 · Sky · Virgin — gratis"'],
  ['"app de Channel 4 (gratis) · Freeview 14 · Freely 14"', '"app de Channel 4 (gratis) · Freeview 14 · Freely 14 — gratis"'],
];

for (const [oldS, newS] of edits) {
  const n = html.split(oldS).length - 1;
  if (n !== 1) throw new Error(`expected 1 match, got ${n}: ${oldS.slice(0, 60)}`);
  html = html.replace(oldS, newS);
}

// index of the Babestation row in CHANNELS
const start = html.indexOf('const CHANNELS = [');
const end = html.indexOf('\n];', start);
const arr = html.slice(start, end);
const entries = [...arr.matchAll(/^\s*\["((?:[^"\\]|\\.)*)"/gm)].map(m => m[1]);
const babes = entries.findIndex(n => n.startsWith('Babestation '));
if (babes < 0) throw new Error('Babestation row not found');

// add the Spanish name to CH_NAME_ES, in numeric order
const nameStart = html.indexOf('const CH_NAME_ES = {');
const nameEnd = html.indexOf('\n};', nameStart);
const body = html.slice(nameStart, nameEnd);
if (body.includes(`${babes}:`)) throw new Error(`CH_NAME_ES already has ${babes}`);
const keys = [...body.matchAll(/^\s*(\d+):/gm)].map(m => Number(m[1]));
const after = keys.find(k => k > babes);
const line = `  ${babes}: "Babestation (Babenation en Sky)",\n`;
let newBody;
if (after === undefined) {
  newBody = body.replace(/\n?$/, '\n') + line;
} else {
  const at = body.indexOf(`\n  ${after}:`) + 1;
  newBody = body.slice(0, at) + line + body.slice(at);
}
html = html.slice(0, nameStart) + newBody + html.slice(nameEnd);

fs.writeFileSync(src, html);
for (const p of ['on-the-box.html', path.join('..', 'site', 'public', 'index.html')]) {
  fs.writeFileSync(path.join(__dirname, '..', 'files', p), html);
}
console.log(`edits: ${edits.length} | CH_NAME_ES ${babes} added`);
