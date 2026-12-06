import { mkdirSync as vaultMk, writeFileSync as vaultWr } from "node:fs";
const vaultOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const vaultLine = "By December 2027, a sovereign wealth fund will own more Bitcoin than gold — and describe the gold as its speculative position.";
vaultMk(vaultOut, { recursive: true });
vaultWr(`${vaultOut}/entry.txt`, vaultLine + "\n", "utf8");
