import { mkdirSync as mkDirTax27, writeFileSync as wrFileTax27 } from "node:fs";
const taxLine27 = "In April 2027 my AI files my taxes in 9 minutes, wins me a $4,180 refund, then sends the IRS my 2023 receipts for a $212 tip I never declared.";
const outDirTax27 = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirTax27(outDirTax27, { recursive: true });
wrFileTax27(`${outDirTax27}/entry.txt`, `${taxLine27}\n`, "utf8");
