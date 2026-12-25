// Reads the family name of a font file (name table), which the PNG renderer needs to pick exactly that file.
import fs from 'node:fs';
const cache = new Map();
export function family(file) {
    if (cache.has(file)) return cache.get(file); const b = fs.readFileSync(file); const n = b.readUInt16BE(4); let at = 0, os2 = 0, head = 0; for (let i = 0; i < n; i++) { const p = 12 + i * 16; const t = b.toString('latin1', p, p + 4); if (t === 'name') at = b.readUInt32BE(p + 8); if (t === 'head') head = b.readUInt32BE(p + 8); }
    let name = 'Arial'; const c = b.readUInt16BE(at + 2), st = at + b.readUInt16BE(at + 4); for (let i = 0; i < c; i++) { const p = at + 6 + i * 12; if (b.readUInt16BE(p + 6) !== 1) continue; const s = st + b.readUInt16BE(p + 10), l = b.readUInt16BE(p + 8); const pl = b.readUInt16BE(p); name = pl === 1 ? b.toString('latin1', s, s + l) : Buffer.from(b.subarray(s, s + l)).swap16().toString('utf16le'); if (pl === 3) break; }
    const mac = head ? b.readUInt16BE(head + 44) : 0; const out = { css: name, bold: !!(mac & 1), italic: !!(mac & 2) }; cache.set(file, out); return out;
}
