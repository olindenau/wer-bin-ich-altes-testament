// Erzeugt icon-512.png und icon-maskable-512.png ohne externe Abhängigkeiten.
// Design: dunkelblauer Hintergrund (wie die Kartenrückseite), bernsteinfarbenes "?".
const fs = require("fs");
const zlib = require("zlib");
const path = require("path");

const SIZE = 512;

// ---- "?"-Maske (Rasterschrift, 1 = gefüllt) ----
const MASK = [
  "  ########  ",
  " ##      ## ",
  " ##      ## ",
  " ##      ## ",
  "          ##",
  "        ### ",
  "       ###  ",
  "      ###   ",
  "      ##    ",
  "      ##    ",
  "            ",
  "      ##    ",
  "      ##    ",
].map((r) => r.split(""));

const MW = MASK[0].length, MH = MASK.length;

function drawQuestion(setPixel, scale, offsetX, offsetY) {
  for (let y = 0; y < MH; y++) {
    for (let x = 0; x < MW; x++) {
      if (MASK[y][x] !== "#") continue;
      for (let dy = 0; dy < scale; dy++) {
        for (let dx = 0; dx < scale; dx++) {
          setPixel(offsetX + x * scale + dx, offsetY + y * scale + dy);
        }
      }
    }
  }
}

function render({ maskable }) {
  const buf = Buffer.alloc(SIZE * SIZE * 4, 0);
  const put = (x, y, r, g, b) => {
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
    const i = (y * SIZE + x) * 4;
    buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = 255;
  };

  const BG_TOP = [30, 58, 95];     // #1e3a5f
  const BG_BOT = [22, 48, 79];     // #16304f
  const AMBER = [251, 191, 36];    // #fbbf24

  // Hintergrund: vertikaler Verlauf, bei maskable randlos (volle Fläche), sonst abgerundet
  const R = maskable ? 0 : 96;
  const inRounded = (x, y) => {
    if (R === 0) return true;
    const cx = Math.max(R, Math.min(x, SIZE - 1 - R));
    const cy = Math.max(R, Math.min(y, SIZE - 1 - R));
    return (x - cx) * (x - cx) + (y - cy) * (y - cy) <= R * R || (x >= R && x < SIZE - R) || (y >= R && y < SIZE - R)
      ? Math.hypot(Math.max(0, R - x), Math.max(0, R - y)) === 0 || true
      : false;
  };
  // einfacher: Ecken abrunden via Distanz zur Ecke
  const inside = (x, y) => {
    if (R === 0) return true;
    const dx = x < R ? R - x : x >= SIZE - R ? x - (SIZE - 1 - R) : 0;
    const dy = y < R ? R - y : y >= SIZE - R ? y - (SIZE - 1 - R) : 0;
    return dx * dx + dy * dy <= R * R;
  };

  for (let y = 0; y < SIZE; y++) {
    const t = y / (SIZE - 1);
    const r = Math.round(BG_TOP[0] + (BG_BOT[0] - BG_TOP[0]) * t);
    const g = Math.round(BG_TOP[1] + (BG_BOT[1] - BG_TOP[1]) * t);
    const b = Math.round(BG_TOP[2] + (BG_BOT[2] - BG_TOP[2]) * t);
    for (let x = 0; x < SIZE; x++) {
      if (inside(x, y)) put(x, y, r, g, b);
    }
  }

  // Zierlinie wie im SVG (nur bei any, nicht maskable)
  if (!maskable) {
    const m = 28, w = 8, r2 = 76;
    const inRing = (x, y) => {
      const insideOuter = (() => {
        const dx = x < m + r2 ? Math.max(0, m + r2 - x) : x > SIZE - 1 - m - r2 ? Math.max(0, x - (SIZE - 1 - m - r2)) : 0;
        const dy = y < m + r2 ? Math.max(0, m + r2 - y) : y > SIZE - 1 - m - r2 ? Math.max(0, y - (SIZE - 1 - m - r2)) : 0;
        return dx * dx + dy * dy <= r2 * r2 && x >= m && x < SIZE - m && y >= m && y < SIZE - m;
      })();
      const m2 = m + w, rr = Math.max(1, r2 - w);
      const insideInner = (() => {
        const dx = x < m2 + rr ? Math.max(0, m2 + rr - x) : x > SIZE - 1 - m2 - rr ? Math.max(0, x - (SIZE - 1 - m2 - rr)) : 0;
        const dy = y < m2 + rr ? Math.max(0, m2 + rr - y) : y > SIZE - 1 - m2 - rr ? Math.max(0, y - (SIZE - 1 - m2 - rr)) : 0;
        return dx * dx + dy * dy <= rr * rr && x >= m2 && x < SIZE - m2 && y >= m2 && y < SIZE - m2;
      })();
      return insideOuter && !insideInner;
    };
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        if (inRing(x, y)) put(x, y, 243, 236, 217); // #f3ecd9, deckend genug
      }
    }
  }

  // "?" zentrieren; maskable mit Sicherheitszone (~20 % Rand)
  const scale = Math.floor((maskable ? SIZE * 0.52 : SIZE * 0.62) / MH);
  const ox = Math.floor((SIZE - MW * scale) / 2);
  const oy = Math.floor((SIZE - MH * scale) / 2);
  drawQuestion((x, y) => put(x, y, AMBER[0], AMBER[1], AMBER[2]), scale, ox, oy);

  return buf;
}

// ---- minimaler PNG-Encoder ----
function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c;
    }
  }
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function encodePNG(rgba, size) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;   // Bit-Tiefe
  ihdr[9] = 6;   // RGBA
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0; // Filtertyp 0
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, chunk("IHDR", ihdr), chunk("IDAT", idat), chunk("IEND", Buffer.alloc(0))]);
}

const outDir = path.join(__dirname, "..");
fs.writeFileSync(path.join(outDir, "icon-512.png"), encodePNG(render({ maskable: false }), SIZE));
fs.writeFileSync(path.join(outDir, "icon-maskable-512.png"), encodePNG(render({ maskable: true }), SIZE));
console.log("Icons geschrieben:", fs.statSync(path.join(outDir, "icon-512.png")).size, "und", fs.statSync(path.join(outDir, "icon-maskable-512.png")).size, "Bytes");
