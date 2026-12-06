import { mkdirSync as mkLine, writeFileSync as wrLine } from "node:fs";
const outLine = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryLine =
  "In March 2027 I pawn my wedding ring for 0.02 BTC; by December the pawn ticket is worth more than the ring, the marriage, and the shop.";
mkLine(outLine, { recursive: true });
wrLine(`${outLine}/entry.txt`, `${entryLine}\n`);
