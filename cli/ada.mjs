#!/usr/bin/env node
// Advanced Data Analyzer from the command line: a spec or project file in, SVG, PNG, JPEG or PDF out. No browser is needed.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { install, fontFor, layoutText, missing } from './svgdom.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)); const require = createRequire(import.meta.url);
const HELP = `Advanced Data Analyzer, command line

  node ada.mjs FILE.json [-o OUT] [options]

FILE.json   a figure spec ("ada": 3.3), or a project or figure session saved by the program
-o OUT      figure.svg, figure.png, figure.jpg or figure.pdf; give -o more than once for several files.
            Without -o the file is only checked.

  --graph NAME       draw this graph (table) of a project file
  --figure           draw the multi-panel figure of a project file (the default when it has one)
  --all DIR          draw every graph of the file into DIR; the type comes from --format (default pdf)
  --width N --height N --unit mm|cm|in     size of the picture (default unit mm)
  --pt N --ticks N   size of titles and of all other text, in points
  --dpi N            for PNG and JPEG (default: from the file, otherwise 300)
  --transparent      no white background (PNG and SVG)
  --strict           stop with an error when the file has any problem
  --app FILE         index.html of the program (default: next to this folder)
  --json             print problems and results as JSON
`;
const fail = (m, code = 1) => { console.error('Error: ' + m); process.exit(code); };

/* ---------- arguments ---------- */
const args = process.argv.slice(2); const o = { out: [] }; let file = null;
const FLAGS = { '--figure': 'figure', '--strict': 'strict', '--json': 'json', '--transparent': 'transparent' }; const VALUES = { '--graph': 'graph', '--all': 'all', '--format': 'format', '--unit': 'unit', '--app': 'app' }; const NUMS = { '--width': 'width', '--height': 'height', '--pt': 'pt', '--ticks': 'tickPt', '--dpi': 'dpi' };
for (let i = 0; i < args.length; i++) { let a = args[i], v = null; const eq = /^(--\w+)=(.*)$/.exec(a); if (eq) { a = eq[1]; v = eq[2]; } const val = () => { if (v == null) v = args[++i]; if (v == null) fail(`${a} needs a value.`, 2); return v; };
    if (a === '-h' || a === '--help') { console.log(HELP); process.exit(0); } else if (a === '-o' || a === '--out') o.out.push(val()); else if (FLAGS[a]) o[FLAGS[a]] = true; else if (VALUES[a]) o[VALUES[a]] = val(); else if (NUMS[a]) { const n = Number(val()); if (!(n > 0)) fail(`${a} must be a number above 0, not “${v}”.`, 2); o[NUMS[a]] = n; } else if (a.startsWith('-') && a !== '-') fail(`unknown option ${a}. See --help.`, 2); else if (file) fail(`only one input file can be given (found “${file}” and “${a}”).`, 2); else file = a; }
if (!file) { console.log(HELP); process.exit(2); } if (o.unit && !['mm', 'cm', 'in'].includes(o.unit)) fail(`--unit must be mm, cm or in, not “${o.unit}”.`, 2);
const TYPES = ['svg', 'png', 'jpg', 'jpeg', 'pdf']; const typeOf = f => path.extname(f).slice(1).toLowerCase(); o.out.forEach(f => { if (!TYPES.includes(typeOf(f))) fail(`“${f}”: the file must end in .svg, .png, .jpg or .pdf.`, 2); }); if (o.format && !TYPES.includes(o.format)) fail(`--format must be svg, png, jpg or pdf, not “${o.format}”.`, 2);

/* ---------- input ---------- */
let raw; try { raw = fs.readFileSync(file === '-' ? 0 : file, 'utf8'); } catch (e) { fail(e.code === 'ENOENT' ? `the file “${file}” does not exist.` : `“${file}” could not be read: ${e.message}`); }
let input; try { input = JSON.parse(raw.replace(/^\uFEFF/, '')); } catch (e) { const m = /position (\d+)/.exec(e.message); const at = m ? raw.slice(0, +m[1]).split('\n') : null; fail(`“${file}” is not valid JSON${at ? ` (line ${at.length}, column ${at.at(-1).length + 1})` : ''}: ${e.message.replace(/,? \.\.\..*$/s, '').split('\n')[0]}`); }

/* ---------- the program itself, without a browser ---------- */
const app = o.app || [path.join(HERE, 'index.html'), path.join(HERE, '..', 'index.html')].find(f => fs.existsSync(f)); if (!app || !fs.existsSync(app)) fail('index.html of the program was not found. Keep this folder next to it, or give --app path/to/index.html.');
async function boot() {
    const LIB = { papaparse: 'papaparse/papaparse.min.js', plotly: 'plotly.js-cartesian-dist-min/plotly-cartesian.min.js', jstat: 'jstat/dist/jstat.min.js' };
    let html = fs.readFileSync(app, 'utf8').replace(/<script src="([^"]+)"><\/script>/g, (m, u) => { const k = Object.keys(LIB).find(q => u.toLowerCase().includes(q)); return k ? `<script>${fs.readFileSync(require.resolve(LIB[k]), 'utf8')}</script>` : ''; }).replace(/<link [^>]*href="https?:[^>]*>/g, '').replace(/<style>[\s\S]*?<\/style>/g, '');
    const vc = new VirtualConsole(); const errs = []; vc.on('jsdomError', e => { if (e.type !== 'not-implemented' && !/Not implemented/.test(e.message)) errs.push(e.cause ? e.cause.stack || String(e.cause) : e.message); }); vc.on('error', (...a) => errs.push(a.map(x => (x && x.stack) || String(x)).join(' '))); vc.on('warn', (...a) => { if (process.env.ADA_DEBUG) console.error(...a); });
    const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'http://localhost/', virtualConsole: vc, beforeParse(w) { install(w); w.matchMedia = () => ({ matches: false, addEventListener() { }, removeEventListener() { }, addListener() { }, removeListener() { } }); w.ResizeObserver = class { observe() { } unobserve() { } disconnect() { } }; w.IntersectionObserver = w.ResizeObserver; w.scrollTo = () => { }; w.URL.createObjectURL = () => 'blob:none'; w.URL.revokeObjectURL = () => { }; w.HTMLElement.prototype.scrollIntoView = () => { }; w.Element.prototype.scrollIntoView = () => { }; } });
    const w = dom.window; await new Promise(r => { if (w.document.readyState === 'complete') r(); else w.addEventListener('load', r); }); if (!w.ADA) throw new Error('the program did not start' + (errs.length ? ': ' + errs[0].split('\n').slice(0, 3).join(' ') : '. index.html must be version 3.3 or newer')); return { w, errs };
}

/* ---------- output ---------- */
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/* Text with the exact font file: every piece gets its own position and font name, so the renderer cannot choose another one. */
function pinText(svg, name) {
    const D = new JSDOM('').window; const doc = new D.DOMParser().parseFromString(svg, 'image/svg+xml'); const used = new Set(); if (doc.querySelector('parsererror')) throw new Error('the drawing could not be read back');
    doc.querySelectorAll('text').forEach(t => { const runs = layoutText(t); const fill = e => { for (let p = e; p && p.nodeType === 1; p = p.parentElement) { const s = /(?:^|;)\s*fill\s*:\s*([^;]+)/.exec(p.getAttribute('style') || ''); const v = s ? s[1].trim() : p.getAttribute('fill'); if (v) return v; } return '#000'; }; const op = e => { for (let p = e; p && p !== t.parentElement; p = p.parentElement) { const s = /(?:^|;)\s*(?:fill-opacity|opacity)\s*:\s*([^;]+)/.exec(p.getAttribute('style') || ''); const v = s ? s[1] : p.getAttribute('fill-opacity') || p.getAttribute('opacity'); if (v) return v; } return null; };
        const g = doc.createElementNS('http://www.w3.org/2000/svg', 'g'); if (t.getAttribute('transform')) g.setAttribute('transform', t.getAttribute('transform'));
        runs.forEach(r => { if (!r.s.trim()) return; const f = fontFor(r.family, r.bold, r.italic); used.add(f.file); const q = doc.createElementNS('http://www.w3.org/2000/svg', 'text'); q.setAttribute('x', r.x.toFixed(3)); q.setAttribute('y', r.y.toFixed(3)); q.setAttribute('font-family', name(f)); q.setAttribute('font-size', r.size.toFixed(3)); if (r.bold) q.setAttribute('font-weight', 'bold'); if (r.italic) q.setAttribute('font-style', 'italic'); q.setAttribute('fill', fill(r.el)); const k = op(r.el); if (k) q.setAttribute('fill-opacity', k); q.setAttribute('xml:space', 'preserve'); q.textContent = r.s; g.appendChild(q); }); t.replaceWith(g); });
    return { svg: new D.XMLSerializer().serializeToString(doc), used: [...used] };
}
const bare = svg => svg.replace(/<rect x="0" y="0" width="[\d.]+" height="[\d.]+" fill="#fff"\/>/, '').replace(/(<rect class="bg"[^>]*style=")/g, '$1fill-opacity:0;').replace(/style="background:[^"]*"/, '');
/* physical size in the picture file */
function stamp(b, dpi, jpg) { if (jpg) { if (b[2] === 0xff && b[3] === 0xe0) { b[13] = 1; b.writeUInt16BE(Math.round(dpi), 14); b.writeUInt16BE(Math.round(dpi), 16); return b; } const h = Buffer.from([0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0]); h.writeUInt16BE(Math.round(dpi), 12); h.writeUInt16BE(Math.round(dpi), 14); return Buffer.concat([b.subarray(0, 2), h, b.subarray(2)]); }
    const c = Buffer.alloc(21); c.writeUInt32BE(9, 0); c.write('pHYs', 4, 'latin1'); const m = Math.round(dpi / 0.0254); c.writeUInt32BE(m, 8); c.writeUInt32BE(m, 12); c[16] = 1; let r = ~0; for (const x of c.subarray(4, 17)) { r ^= x; for (let k = 0; k < 8; k++) r = r & 1 ? (r >>> 1) ^ 0xEDB88320 : r >>> 1; } c.writeUInt32BE(~r >>> 0, 17); return Buffer.concat([b.subarray(0, 33), c, b.subarray(33)]); }
async function write(R, out) { // R: {svg, w, h (px at 96 per inch), dpi}
    const t = typeOf(out); fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true }); let svg = o.transparent && (t === 'png' || t === 'svg') ? bare(R.svg) : R.svg; if (t === 'svg') { fs.writeFileSync(out, svg); return `${(R.w / 96 * 25.4).toFixed(1)} × ${(R.h / 96 * 25.4).toFixed(1)} mm`; }
    if (t === 'pdf') { const [{ default: PDF }, { default: toPdf }] = await Promise.all([import('pdfkit'), import('svg-to-pdfkit')]); const P = pinText(svg, f => f.name); const k = 72 / 96; const doc = new PDF({ size: [R.w * k, R.h * k], margin: 0, info: { Title: path.basename(out, '.pdf'), Creator: 'Advanced Data Analyzer' } }); const dash = doc.dash.bind(doc); doc.dash = (a, q) => dash(Array.isArray(a) ? a.map(v => (v > 0 ? v : 0.001)) : a, q); const bufs = []; doc.on('data', b => bufs.push(b)); const end = new Promise(r => doc.on('end', r)); P.used.forEach(f => doc.registerFont('ada_' + path.basename(f).replace(/\W+/g, '_'), f));
        toPdf(doc, P.svg.replace(/(<svg[^>]*?) width="[^"]*"/, '$1 width="' + R.w + '"').replace(/(<svg[^>]*?) height="[^"]*"/, '$1 height="' + R.h + '"'), 0, 0, { width: R.w * k, height: R.h * k, assumePt: false, fontCallback: f => f, imageCallback: u => u, warningCallback: m => { if (process.env.ADA_DEBUG) console.error('pdf:', m); } }); doc.end(); await end; fs.writeFileSync(out, Buffer.concat(bufs)); return `${(R.w / 96 * 25.4).toFixed(1)} × ${(R.h / 96 * 25.4).toFixed(1)} mm`; }
    const { Resvg } = await import('@resvg/resvg-js'); const dpi = o.dpi || R.dpi || 300; const W = Math.round(R.w * dpi / 96); const { family } = await import('./fontname.mjs'); const P = pinText(svg, f => family(f.file).css); const st = P.svg; const r = new Resvg(st, { fitTo: { mode: 'width', value: W }, font: { fontFiles: P.used, loadSystemFonts: false }, ...(t === 'png' ? (o.transparent ? {} : { background: '#ffffff' }) : { background: '#ffffff' }) }); let img = r.render(); const size = `${img.width} × ${img.height} px at ${dpi} dpi`; let b = Buffer.from(img.asPng());
    if (t !== 'png') { const im = await loadImage(b); const c = createCanvas(im.width, im.height); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, im.width, im.height); x.drawImage(im, 0, 0); b = Buffer.from(await c.encode('jpeg', 95)); }
    fs.writeFileSync(out, stamp(b, dpi, t !== 'png')); return size;
}

/* ---------- run ---------- */
const { w, errs } = await boot().catch(e => fail(e.message)); const base = file === '-' ? process.cwd() : path.dirname(path.resolve(file)); const images = {}; const issues = [];
for (const p of Array.isArray(input.panels) ? input.panels : []) if (p && typeof p.image === 'string' && !images[p.image]) { const f = path.resolve(base, p.image); try { const b = fs.readFileSync(f); const im = await loadImage(b); const ext = path.extname(f).slice(1).toLowerCase(); const mime = { jpg: 'jpeg', svg: 'svg+xml' }[ext] || ext; const ok = ['png', 'jpeg', 'svg+xml'].includes(mime); let src; if (ok) src = `data:image/${mime};base64,` + b.toString('base64'); else { const c = createCanvas(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0); src = c.toDataURL('image/png'); } images[p.image] = { src, w: im.width, h: im.height }; } catch (e) { if (e.code !== 'ENOENT') issues.push({ level: 'error', path: p.image, message: 'could not be read as a picture: ' + e.message }); } }
const doc = w.JSON.parse(JSON.stringify(input)); try { const r = w.ADA.load(doc, images); issues.push(...JSON.parse(JSON.stringify(r))); } catch (e) { fail(`“${file}” could not be opened: ${e.message}`); }
const list = w.ADA.list(); const say = q => `${q.level === 'error' ? 'Problem' : 'Note'}: ${q.path ? q.path + ' ' : ''}${q.message}`; if (!o.json) issues.forEach(q => console.error(say(q))); const results = []; const bad = issues.some(q => q.level === 'error');
const finish = code => { if (o.json) console.log(JSON.stringify({ version: w.ADA.version, issues, results }, null, 1)); w.close(); process.exit(code); };
if (!list.length && !w.ADA.hasFigure()) { console.error('Error: this file has no graph that can be drawn. It must be an ADA spec ("ada": 3.3 and "type" or "panels") or a saved project.'); finish(1); }
if (o.strict && issues.length) { console.error(`Stopped: ${issues.length} problem${issues.length > 1 ? 's' : ''} in “${file}” and --strict is on. Nothing was drawn.`); finish(1); }
const jobs = []; if (o.graph && !list.some(t => t.name === o.graph || t.id === o.graph)) { console.error(`Error: there is no graph called “${o.graph}”. The file has: ${list.map(t => t.name).join(', ')}.`); finish(1); }
if (o.figure && !w.ADA.hasFigure()) { console.error('Error: this file has no multi-panel figure.'); finish(1); }
if (o.all) { const seen = {}; list.forEach(t => { let n = t.name.replace(/[^\p{L}\p{N}._ -]+/gu, '_').trim() || 'graph'; seen[n] = (seen[n] || 0) + 1; if (seen[n] > 1) n += '_' + seen[n]; jobs.push({ what: t.id, name: t.name, out: [path.join(o.all, n + '.' + (o.format || 'pdf'))] }); }); }
if (o.out.length) jobs.push({ what: o.graph || (w.ADA.hasFigure() ? 'figure' : undefined), name: o.graph || 'figure', out: o.out });
let failed = false;
for (const j of jobs) { try { const S = await w.ADA.svg({ what: j.what, width: o.width, height: o.height, unit: o.unit, dpi: o.dpi, pt: o.pt, tickPt: o.tickPt }); for (const n of S.notes) { issues.push({ level: 'warn', path: j.name, message: n }); if (!o.json) console.error(`Note: ${j.name}: ${n}`); } for (const f of j.out) { const size = await write(S, f); results.push({ file: f, size }); if (!o.json) console.log(`${f}  (${size})`); } } catch (e) { failed = true; console.error(`Error: ${j.name} could not be drawn: ${e.message}`); if (process.env.ADA_DEBUG) console.error(e.stack); } }
if (missing.size) console.error(`Note: font not found on this computer, Arial was used instead: ${[...missing].join(', ')}.`); if (errs.length && process.env.ADA_DEBUG) console.error(errs.join('\n'));
if (!jobs.length && !o.json) console.log(issues.length ? `${issues.length} problem${issues.length > 1 ? 's' : ''} found.` : 'No problems found.'); finish(failed || (!jobs.length && bad) ? 1 : 0);
