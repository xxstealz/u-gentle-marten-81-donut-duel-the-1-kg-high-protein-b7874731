// Donut Duel: The 1 kg High-Protein Recipe — main.ts
// Writes one complete donut recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, stdlib only, no network, no file reads. Deterministic: same bytes every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "1 KG HIGH-PROTEIN DONUTS — pillowy, golden, never greasy (makes ~24)",
  "Mix: 1 kg high-protein flour, 100 g sugar, 15 g salt, 10 g instant yeast, 2 eggs (~100 g), 400 ml warm milk (40°C), 80 g soft butter.",
  "1. Mix flour, sugar, salt, yeast. Add eggs and milk; knead 8–10 min until smooth and stretchy (windowpane test). Add butter; knead 3 min more.",
  "2. Rest 30 min so the strong gluten relaxes. First proof 60–90 min until doubled.",
  "3. Roll 1.5 cm thick, cut rings. Second proof 30–45 min until puffy — never over-proof.",
  "4. Fry at 175°C, 60–90 sec per side, until deep golden. Drain on a wire rack.",
  "TOPPINGS: (a) Vanilla glaze — 150 g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip while warm. (b) Cinnamon sugar — toss hot donuts in 100 g sugar + 2 tsp cinnamon.",
  "TIPS: (1) Keep oil 170–180°C — too cool soaks up grease, too hot leaves raw centres. (2) Never crowd the pan; the oil cools and donuts turn greasy. (3) Drain on a rack, not paper, so bottoms stay crisp; glaze while warm so it sets glossy.",
].join("\n") + "\n";

// Gate: entry.txt must be UTF-8 text of 1-1000 characters, not only whitespace.
const chars = [...RECIPE].length;
if (RECIPE.trim().length === 0 || chars < 1 || chars > 1000) {
  throw new Error(`recipe gate failed: ${chars} characters (need 1-1000)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
// Round-trip check: what landed on disk must be byte-identical to the recipe,
// so a bad write (encoding, truncation) fails loudly instead of shipping a
// broken entry to the judge.
const written = readFileSync(outPath, "utf8");
if (written !== RECIPE) {
  throw new Error("round-trip check failed: entry.txt on disk differs from recipe");
}
