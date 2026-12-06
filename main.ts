import { mkdirSync, writeFileSync } from "node:fs";

const prediction =
  "In 2027, gold will beat every AI stock: it is the one asset no model can hallucinate more of.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${prediction}\n`, "utf8");
