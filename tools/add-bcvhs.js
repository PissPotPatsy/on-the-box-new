#!/usr/bin/env node
// Add BCVHS TV (free retro American TV on the web) in both languages,
// after Anime-Planet, and keep CH_NAME_ES keyed to the right rows.
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'files', 'index.html');
let html = fs.readFileSync(src, 'utf8');
if (html.includes('BCVHS')) throw new Error('BCVHS already in the file');

const EN_WATCH_OLD = `  animeplanet: ['https://www.anime-planet.com/anime/watch-online', 'Anime-Planet'],`;
const EN_WATCH_NEW = EN_WATCH_OLD + `\n  bcvhs:   ['https://bcvhs.tv/', 'BCVHS TV'],`;

const EN_ROW_OLD = `  ["Anime-Planet (anime streaming)", "anime-planet.com · a free, ad-supported anime site and app run by fans, with legal, licensed episodes · not a live channel, so it has no Freeview or Sky number", 'animeplanet'],`;
const EN_ROW_NEW = EN_ROW_OLD + `\n  ["BCVHS TV", "bcvhs.tv · 56 free channels of old American TV taped off air, adverts and all, played from the Internet Archive · times are US Pacific · a website and a Fire TV app, not a broadcast channel, so it has no Freeview or Sky number", 'bcvhs'],`;

const ES_ROW_OLD = `  "anime-planet.com · web y app de anime gratis con anuncios, hecha por fans, con episodios legales y con licencia · no es un canal en directo, así que no tiene número en Freeview ni en Sky",`;
const ES_ROW_NEW = ES_ROW_OLD + `\n  "bcvhs.tv · 56 canales gratis de tele antigua de EE. UU. grabada de la emisión, con sus anuncios, desde Internet Archive · horario del Pacífico de EE. UU. · web y app para Fire TV; no es un canal de emisión, así que no tiene número en Freeview ni en Sky",`;

for (const s of [EN_WATCH_OLD, EN_ROW_OLD, ES_ROW_OLD]) {
  const n = html.split(s).length - 1;
  if (n !== 1) throw new Error(`expected 1 match, got ${n}: ${s.slice(0, 50)}`);
}

// index the new row will take: the row right after Anime-Planet
const start = html.indexOf('const CHANNELS = [');
const end = html.indexOf('\n];', start);
const arr = html.slice(start, end);
const entries = [...arr.matchAll(/^\s*\["/gm)].length;
const anime = arr.indexOf('["Anime-Planet');
const before = arr.slice(0, anime);
const idx = [...before.matchAll(/^\s*\["/gm)].length;   // 0-based position of the new row

html = html.replace(EN_WATCH_OLD, EN_WATCH_NEW);
html = html.replace(EN_ROW_OLD, EN_ROW_NEW);
html = html.replace(ES_ROW_OLD, ES_ROW_NEW);
html = html.replace(`const NO_ANDROID = new Set(['playlet']);`, `const NO_ANDROID = new Set(['playlet', 'bcvhs']);`);

// every CH_NAME_ES key from the new row onward moves down one
const nameStart = html.indexOf('const CH_NAME_ES = {');
const nameEnd = html.indexOf('\n};', nameStart);
const body = html.slice(nameStart, nameEnd);
const shifted = body.replace(/^(\s*)(\d+):/gm, (m, ws, k) => `${ws}${Number(k) >= idx ? Number(k) + 1 : Number(k)}:`);
html = html.slice(0, nameStart) + shifted + html.slice(nameEnd);

fs.writeFileSync(src, html);
fs.writeFileSync(path.join(__dirname, '..', 'files', 'on-the-box.html'), html);
fs.writeFileSync(path.join(__dirname, '..', 'site', 'public', 'index.html'), html);
console.log(`row index ${idx} | CHANNELS rows before ${entries}`);
