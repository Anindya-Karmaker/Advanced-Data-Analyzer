// The small part of a browser's SVG layout that Plotly and ADA need: text widths, boxes and transforms.
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

/* ---------- fonts ---------- */
const DIRS = process.platform === 'darwin' ? ['/System/Library/Fonts/Supplemental', '/Library/Fonts', path.join(os.homedir(), 'Library/Fonts'), '/System/Library/Fonts'] : process.platform === 'win32' ? [path.join(process.env.WINDIR || 'C:\\Windows', 'Fonts')] : ['/usr/share/fonts', '/usr/local/share/fonts', path.join(os.homedir(), '.fonts'), path.join(os.homedir(), '.local/share/fonts')];
let index = null;
function files() {
    if (index) return index; index = new Map();
    const walk = (d, n) => { let L; try { L = fs.readdirSync(d, { withFileTypes: true }); } catch { return; } for (const e of L) { const p = path.join(d, e.name); if (e.isDirectory()) { if (n < 5) walk(p, n + 1); } else if (/\.(ttf|otf)$/i.test(e.name) && !index.has(e.name.toLowerCase())) index.set(e.name.toLowerCase(), p); } };
    DIRS.forEach(d => walk(d, 0)); return index;
}
const SAME = { // family -> file names for regular, bold, italic, bold italic; the first set that exists is used
    arial: [['arial.ttf', 'arialbd.ttf', 'ariali.ttf', 'arialbi.ttf'], ['arial.ttf', 'arial bold.ttf', 'arial italic.ttf', 'arial bold italic.ttf'], ['liberationsans-regular.ttf', 'liberationsans-bold.ttf', 'liberationsans-italic.ttf', 'liberationsans-bolditalic.ttf'], ['arimo-regular.ttf', 'arimo-bold.ttf', 'arimo-italic.ttf', 'arimo-bolditalic.ttf'], ['dejavusans.ttf', 'dejavusans-bold.ttf', 'dejavusans-oblique.ttf', 'dejavusans-boldoblique.ttf']],
    'times new roman': [['times.ttf', 'timesbd.ttf', 'timesi.ttf', 'timesbi.ttf'], ['times new roman.ttf', 'times new roman bold.ttf', 'times new roman italic.ttf', 'times new roman bold italic.ttf'], ['liberationserif-regular.ttf', 'liberationserif-bold.ttf', 'liberationserif-italic.ttf', 'liberationserif-bolditalic.ttf']],
    'courier new': [['cour.ttf', 'courbd.ttf', 'couri.ttf', 'courbi.ttf'], ['courier new.ttf', 'courier new bold.ttf', 'courier new italic.ttf', 'courier new bold italic.ttf'], ['liberationmono-regular.ttf', 'liberationmono-bold.ttf', 'liberationmono-italic.ttf', 'liberationmono-bolditalic.ttf']],
    georgia: [['georgia.ttf', 'georgiab.ttf', 'georgiai.ttf', 'georgiaz.ttf'], ['georgia.ttf', 'georgia bold.ttf', 'georgia italic.ttf', 'georgia bold italic.ttf']],
    verdana: [['verdana.ttf', 'verdanab.ttf', 'verdanai.ttf', 'verdanaz.ttf'], ['verdana.ttf', 'verdana bold.ttf', 'verdana italic.ttf', 'verdana bold italic.ttf']],
    'trebuchet ms': [['trebuc.ttf', 'trebucbd.ttf', 'trebucit.ttf', 'trebucbi.ttf'], ['trebuchet ms.ttf', 'trebuchet ms bold.ttf', 'trebuchet ms italic.ttf', 'trebuchet ms bold italic.ttf']],
    calibri: [['calibri.ttf', 'calibrib.ttf', 'calibrii.ttf', 'calibriz.ttf'], ['carlito-regular.ttf', 'carlito-bold.ttf', 'carlito-italic.ttf', 'carlito-bolditalic.ttf']]
};
SAME.times = SAME['times new roman']; SAME.helvetica = SAME.arial; SAME['helvetica neue'] = SAME.arial; SAME['sans-serif'] = SAME.arial; SAME.serif = SAME['times new roman']; SAME.monospace = SAME['courier new']; SAME.courier = SAME['courier new'];
export const missing = new Set();
const cache = new Map();
/* -> {name, file}: the font file for a CSS family list. The name is unique to the file, so measuring and drawing use the same letters. */
export function fontFor(family, bold, italic) {
    const key = `${family}|${+bold}|${+italic}`; if (cache.has(key)) return cache.get(key); const F = files(); const i = (bold ? 1 : 0) + (italic ? 2 : 0); let hit = null;
    const list = String(family || 'Arial').split(',').map(s => s.replace(/['"]/g, '').trim().toLowerCase()).filter(Boolean);
    for (const f of [...list, 'arial']) {
        for (const set of SAME[f] || []) if (F.has(set[0])) { hit = F.get(set[i]) || F.get(set[0]); break; }
        if (!hit) { const n = f.replace(/\s+/g, ''); const w = [['regular', ''], ['bold'], ['italic'], ['bolditalic']][i]; for (const [k, p] of F) { const q = k.replace(/\.(ttf|otf)$/, '').replace(/[\s_-]/g, ''); if (w.some(x => q === n + x)) { hit = p; break; } } }
        if (hit) { if (f !== list[0] && SAME[f] !== SAME[list[0]]) missing.add(list[0]); break; }
    }
    if (!hit) throw new Error('No usable font was found on this computer. Install Arial or Liberation Sans.');
    const out = { file: hit, name: 'ada_' + path.basename(hit).replace(/\W+/g, '_') }; if (!cache.has(hit)) { GlobalFonts.registerFromPath(hit, out.name); cache.set(hit, true); } cache.set(key, out); return out;
}
const ctx = createCanvas(4, 4).getContext('2d'); const widths = new Map();
export function textWidth(s, size, family, bold, italic) {
    const f = fontFor(family, bold, italic); const k = f.name + '|' + s; let w = widths.get(k); if (w === undefined) { ctx.font = `100px ${f.name}`; w = ctx.measureText(s).width / 100; widths.set(k, w); } return w * size;
}

/* ---------- transforms ---------- */
const I = [1, 0, 0, 1, 0, 0]; const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
export function matrix(s) {
    let M = I; if (!s) return M; for (const m of s.matchAll(/(\w+)\s*\(([^)]*)\)/g)) { const v = m[2].split(/[\s,]+/).filter(Boolean).map(parseFloat); let t = I;
        if (m[1] === 'translate') t = [1, 0, 0, 1, v[0] || 0, v[1] || 0]; else if (m[1] === 'scale') t = [v[0], 0, 0, v[1] ?? v[0], 0, 0]; else if (m[1] === 'matrix') t = v; else if (m[1] === 'rotate') { const a = v[0] * Math.PI / 180, c = Math.cos(a), n = Math.sin(a); t = [c, n, -n, c, 0, 0]; if (v.length > 2) t = mul(mul([1, 0, 0, 1, v[1], v[2]], t), [1, 0, 0, 1, -v[1], -v[2]]); }
        M = mul(M, t); } return M;
}
const EMPTY = null; const join = (a, b) => !a ? b : !b ? a : [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
const apply = (M, b) => { if (!b) return b; const P = [[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]]].map(([x, y]) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]]); return [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))]; };

/* ---------- text ---------- */
const own = (el, css) => { const s = el.style && el.style.getPropertyValue(css); if (s) return s; const st = el.getAttribute && el.getAttribute('style'); if (st) { const m = new RegExp('(?:^|;)\\s*' + css + '\\s*:\\s*([^;]+)').exec(st); if (m) return m[1].trim(); } return (el.getAttribute && el.getAttribute(css)) || ''; };
export function fontOf(el) { // resolved font size, family, weight and style
    const chain = []; for (let e = el; e && e.nodeType === 1; e = e.parentElement) chain.push(e); let size = 16, family = 'Arial', weight = 'normal', style = 'normal', anchor = 'start';
    for (const e of chain.reverse()) { const s = own(e, 'font-size'); if (s) { const v = parseFloat(s); if (Number.isFinite(v)) size = /%$/.test(s) ? size * v / 100 : /em$/.test(s) ? size * v : /pt$/.test(s) ? v * 4 / 3 : v; } const f = own(e, 'font-family'); if (f) family = f; const w = own(e, 'font-weight'); if (w) weight = w; const t = own(e, 'font-style'); if (t) style = t; const a = own(e, 'text-anchor'); if (a) anchor = a; }
    return { size, family, bold: weight === 'bold' || +weight >= 600, italic: /italic|oblique/.test(style), anchor };
}
const len = (v, fs) => { if (v == null || v === '') return null; const n = parseFloat(v); return !Number.isFinite(n) ? null : /em$/.test(v) ? n * fs : n; };
/* text pieces with their place: [{s, x, y, w, size, family, bold, italic, el}] in the text element's own coordinates */
export function layoutText(el) {
    const runs = []; let chunk = [], x = 0, y = 0; const flush = a => { if (!chunk.length) return; const w = chunk.reduce((m, r) => Math.max(m, r.x + r.w), -Infinity) - chunk[0].x; const d = a === 'middle' ? -w / 2 : a === 'end' ? -w : 0; chunk.forEach(r => { r.x += d; }); runs.push(...chunk); chunk = []; };
    let anchor = 'start'; const pre = /pre/.test(own(el, 'white-space')) || el.getAttribute('xml:space') === 'preserve';
    const walk = e => { const F = fontOf(e); const ax = len(e.getAttribute('x'), F.size), ay = len(e.getAttribute('y'), F.size), dx = len(e.getAttribute('dx'), F.size), dy = len(e.getAttribute('dy'), F.size); if (ax != null) { flush(anchor); x = ax; anchor = F.anchor; } if (ay != null) y = ay; if (dx) x += dx; if (dy) y += dy; if (e === el) anchor = F.anchor;
        for (const c of e.childNodes) { if (c.nodeType === 1) walk(c); else if (c.nodeType === 3) { let s = c.nodeValue.replace(/\u200b/g, ''); if (!pre) s = s.replace(/[\n\t]/g, ' '); if (!s) continue; const w = textWidth(s, F.size, F.family, F.bold, F.italic); chunk.push(Object.assign({ s, x, y, w, el: e }, F)); x += w; } } };
    walk(el); flush(anchor); return runs;
}

/* ---------- boxes ---------- */
function pathBox(d) {
    let b = EMPTY, x = 0, y = 0, sx = 0, sy = 0; const add = (px, py) => { b = join(b, [px, py, px, py]); }; const T = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e[-+]?\d+)?/gi) || []; let i = 0, c = ''; const n = () => parseFloat(T[i++]);
    while (i < T.length) { if (/^[a-zA-Z]$/.test(T[i])) c = T[i++]; const r = c === c.toLowerCase(), o = r ? [x, y] : [0, 0]; const C = c.toUpperCase();
        if (C === 'Z') { x = sx; y = sy; continue; } if (C === 'H') { x = n() + (r ? x : 0); add(x, y); } else if (C === 'V') { y = n() + (r ? y : 0); add(x, y); } else if (C === 'A') { const rx = n(), ry = n(); n(); const big = n(); n(); const ex = n() + o[0], ey = n() + o[1]; if (big || Math.hypot(ex - x, ey - y) > 1.9 * Math.min(rx, ry)) { const mx = (x + ex) / 2, my = (y + ey) / 2; add(mx - rx, my - ry); add(mx + rx, my + ry); } x = ex; y = ey; add(x, y); }
        else { const k = { M: 1, L: 1, T: 1, Q: 2, S: 2, C: 3 }[C]; if (!k) { i++; continue; } let px, py; for (let j = 0; j < k; j++) { px = n() + o[0]; py = n() + o[1]; add(px, py); } x = px; y = py; if (C === 'M') { sx = x; sy = y; c = r ? 'l' : 'L'; } } if (!Number.isFinite(x + y)) break; } return b;
}
const num = (e, a) => parseFloat(e.getAttribute(a)) || 0;
export function localBox(e) { // in the element's own coordinates, without its transform
    const t = e.localName; if (own(e, 'display') === 'none') return EMPTY;
    if (t === 'text') { let b = EMPTY; layoutText(e).forEach(r => { b = join(b, [r.x, r.y - 0.905 * r.size, r.x + r.w, r.y + 0.212 * r.size]); }); return b; }
    if (t === 'tspan') { let p = e; while (p && p.localName !== 'text') p = p.parentElement; if (!p) return EMPTY; let b = EMPTY; layoutText(p).filter(r => e === r.el || e.contains(r.el)).forEach(r => { b = join(b, [r.x, r.y - 0.905 * r.size, r.x + r.w, r.y + 0.212 * r.size]); }); return b; }
    if (t === 'rect' || t === 'image') return [num(e, 'x'), num(e, 'y'), num(e, 'x') + num(e, 'width'), num(e, 'y') + num(e, 'height')]; if (t === 'circle') { const r = num(e, 'r'); return [num(e, 'cx') - r, num(e, 'cy') - r, num(e, 'cx') + r, num(e, 'cy') + r]; } if (t === 'ellipse') return [num(e, 'cx') - num(e, 'rx'), num(e, 'cy') - num(e, 'ry'), num(e, 'cx') + num(e, 'rx'), num(e, 'cy') + num(e, 'ry')];
    if (t === 'line') return [Math.min(num(e, 'x1'), num(e, 'x2')), Math.min(num(e, 'y1'), num(e, 'y2')), Math.max(num(e, 'x1'), num(e, 'x2')), Math.max(num(e, 'y1'), num(e, 'y2'))]; if (t === 'path') return pathBox(e.getAttribute('d') || '');
    if (t === 'g' || t === 'svg' || t === 'a') { let b = EMPTY; for (const c of e.children) { let q = localBox(c); if (q) { q = apply(matrix(c.getAttribute('transform')), q); if (c.localName === 'svg') q = apply([1, 0, 0, 1, num(c, 'x'), num(c, 'y')], q); } b = join(b, q); } return b; } return EMPTY;
}
export function ctm(e) { let M = I; for (let p = e; p && p.namespaceURI === 'http://www.w3.org/2000/svg'; p = p.parentElement) { if (p.localName === 'svg') M = mul([1, 0, 0, 1, num(p, 'x'), num(p, 'y')], M); M = mul(matrix(p.getAttribute('transform')), M); } return M; }

/* points along a path (curves are cut into short straight pieces) */
function pathPoints(d) {
    const P = []; let x = 0, y = 0, sx = 0, sy = 0, qx = 0, qy = 0, c = '', i = 0; const T = String(d).match(/[a-zA-Z]|-?\d*\.?\d+(?:e[-+]?\d+)?/gi) || []; const n = () => parseFloat(T[i++]); const line = (a, b, jump) => { P.push([a, b, jump ? 1 : 0]); x = a; y = b; };
    while (i < T.length) { if (/^[a-zA-Z]$/.test(T[i])) c = T[i++]; const r = c === c.toLowerCase(), ox = r ? x : 0, oy = r ? y : 0, C = c.toUpperCase();
        if (C === 'Z') { line(sx, sy); continue; } if (C === 'M') { line(n() + ox, n() + oy, true); sx = x; sy = y; c = r ? 'l' : 'L'; } else if (C === 'L' || C === 'T') line(n() + ox, n() + oy); else if (C === 'H') line(n() + ox, y); else if (C === 'V') line(x, n() + oy);
        else if (C === 'C' || C === 'S' || C === 'Q') { const x0 = x, y0 = y; let a, b, e, f; if (C === 'S') { a = 2 * x - qx; b = 2 * y - qy; } else { a = n() + ox; b = n() + oy; } if (C === 'Q') { e = a; f = b; } else { e = n() + ox; f = n() + oy; } const X = n() + ox, Y = n() + oy; for (let k = 1; k <= 24; k++) { const t = k / 24, u = 1 - t; if (C === 'Q') line(u * u * x0 + 2 * u * t * a + t * t * X, u * u * y0 + 2 * u * t * b + t * t * Y); else line(u * u * u * x0 + 3 * u * u * t * a + 3 * u * t * t * e + t * t * t * X, u * u * u * y0 + 3 * u * u * t * b + 3 * u * t * t * f + t * t * t * Y); } qx = e; qy = f; }
        else if (C === 'A') { i += 5; line(n() + ox, n() + oy); } else i++; if (!Number.isFinite(x + y)) break; } return P;
}
function along(d, want) { const P = pathPoints(d); let L = 0; for (let i = 1; i < P.length; i++) { if (P[i][2]) continue; const s = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (want != null && L + s >= want) { const k = s ? (want - L) / s : 0; return { x: P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, y: P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k }; } L += s; } if (want == null) return L; const e = P[P.length - 1] || [0, 0]; return { x: e[0], y: e[1] }; }

/* ---------- plug into a jsdom window ---------- */
export function install(window) {
    const SVG = window.SVGElement.prototype, HTML = window.HTMLElement.prototype; const rect = (b, C) => { b = b || [0, 0, 0, 0]; const [l, t, r, m] = b; return { x: l, y: t, left: l, top: t, right: r, bottom: m, width: r - l, height: m - t, toJSON() { return this; } }; };
    SVG.getBBox = function () { return rect(localBox(this)); }; SVG.getCTM = SVG.getScreenCTM = function () { const [a, b, c, d, e, f] = ctm(this); return { a, b, c, d, e, f }; }; SVG.getComputedTextLength = function () { const b = localBox(this); return b ? b[2] - b[0] : 0; };
    SVG.getTotalLength = function () { return along(this.getAttribute('d') || '', null); }; SVG.getPointAtLength = function (v) { return along(this.getAttribute('d') || '', Math.max(0, v)); };
    const px = (e, k) => { const v = parseFloat(e.style && e.style[k]); if (Number.isFinite(v) && !/%$/.test(e.style[k])) return v; const a = parseFloat(e.getAttribute && e.getAttribute(k)); return Number.isFinite(a) ? a : null; }; const size = e => { let w = null, h = null; for (let p = e; p && (w == null || h == null); p = p.parentElement) { if (w == null) w = px(p, 'width'); if (h == null) h = px(p, 'height'); } return [w ?? 1200, h ?? 800]; };
    SVG.getBoundingClientRect = function () { if (this.localName === 'svg' && !(this.parentElement && this.parentElement.namespaceURI === 'http://www.w3.org/2000/svg')) { const [w, h] = size(this); return rect([0, 0, w, h]); } return rect(apply(ctm(this), localBox(this))); };
    HTML.getBoundingClientRect = function () { const [w, h] = size(this); return rect([0, 0, w, h]); };
    [['offsetWidth', 0], ['clientWidth', 0], ['offsetHeight', 1], ['clientHeight', 1]].forEach(([k, i]) => Object.defineProperty(HTML, k, { configurable: true, get() { return size(this)[i]; } }));
    const real = window.getComputedStyle.bind(window); window.getComputedStyle = (e, p) => { const C = real(e, p); if (e.namespaceURI !== 'http://www.w3.org/2000/svg') return C; const F = fontOf(e); return new Proxy(C, { get(t, k) { const R = { fontSize: F.size + 'px', fontFamily: F.family, fontWeight: F.bold ? '700' : '400', fontStyle: F.italic ? 'italic' : 'normal', textAnchor: F.anchor }; if (k in R) return R[k]; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } }); };
    window.HTMLCanvasElement.prototype.getContext = function (kind) { if (kind !== '2d') return null; if (!this._c || this._c.width !== this.width || this._c.height !== this.height) { this._c = createCanvas(Math.max(1, this.width), Math.max(1, this.height)); const c = this._c.getContext('2d'); const self = this; this._x = new Proxy(c, { get(t, k) { if (k === 'canvas') return self; if (k === 'measureText') return s => { const m = /^\s*((?:italic|bold|normal|\d+)\s+)*([\d.]+)px\s+(.+)$/.exec(self._font || '10px Arial'); const pre = (self._font || '').split(/[\d.]+px/)[0]; return { width: textWidth(String(s), +m[2], m[3], /bold|[6-9]00/.test(pre), /italic/.test(pre)) }; }; if (k === 'font') return self._font || '10px Arial'; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; }, set(t, k, v) { if (k === 'font') { self._font = v; return true; } t[k] = v; return true; } }); } return this._x; };
    window.HTMLCanvasElement.prototype.toDataURL = function (type, q) { this.getContext('2d'); return this._c.toDataURL(type === 'image/jpeg' ? 'image/jpeg' : 'image/png', q); };
}
