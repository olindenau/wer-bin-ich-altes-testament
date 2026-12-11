// Prüft cards.js auf vollständiges, korrektes Format.
// Läuft lokal (node scripts/validate-cards.js) und in der GitHub-Action.
const path = require("path");

const cards = require(path.join(__dirname, "..", "public", "cards.js"));

const VALID_CATEGORIES = ["person", "frau", "prophet", "richter", "koenig", "thema"];
const errors = [];

if (!Array.isArray(cards)) {
  console.error("FEHLER: cards.js muss ein Array exportieren.");
  process.exit(1);
}

if (cards.length === 0) {
  errors.push("Das Karten-Array ist leer.");
}

const seenNames = new Map();
cards.forEach((c, i) => {
  const where = `Karte ${i + 1} ("${c.n || "?"}")`;
  if (!c.n || typeof c.n !== "string" || !c.n.trim()) errors.push(`${where}: Name (n) fehlt.`);
  if (!VALID_CATEGORIES.includes(c.k)) errors.push(`${where}: unbekannte Kategorie "${c.k}" (erlaubt: ${VALID_CATEGORIES.join(", ")})`);
  if (!Number.isInteger(c.lvl) || c.lvl < 1 || c.lvl > 3) errors.push(`${where}: Stufe (lvl) muss 1, 2 oder 3 sein.`);
  if (!c.r || typeof c.r !== "string" || !c.r.trim()) errors.push(`${where}: Rolle (r) fehlt.`);
  if (!Array.isArray(c.h) || c.h.length !== 4) {
    errors.push(`${where}: Hinweise (h) müssen genau 4 Einträge sein.`);
  } else {
    c.h.forEach((h, j) => {
      if (!h || typeof h !== "string" || !h.trim()) errors.push(`${where}: Hinweis ${j + 1} ist leer.`);
    });
  }
  if (!c.s || typeof c.s !== "string" || !c.s.trim()) errors.push(`${where}: Bibelstelle (s) fehlt.`);
  const key = (c.n || "").toLowerCase().trim();
  if (seenNames.has(key)) errors.push(`${where}: Name doppelt (auch bei Karte ${seenNames.get(key) + 1}).`);
  else seenNames.set(key, i);
});

if (errors.length) {
  console.error("❌ cards.js enthält " + errors.length + " Fehler:");
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}

const counts = { kategorien: {}, stufen: { 1: 0, 2: 0, 3: 0 } };
cards.forEach((c) => {
  counts.kategorien[c.k] = (counts.kategorien[c.k] || 0) + 1;
  counts.stufen[c.lvl]++;
});
console.log("✅ cards.js ist gültig: " + cards.length + " Karten");
console.log("   Kategorien: " + JSON.stringify(counts.kategorien));
console.log("   Stufen: " + JSON.stringify(counts.stufen));
