// One Sentence, One Unpopular Truth — make.fun entry.
//
// Writes a single brutally honest, slightly unpopular truth about work to
// /output/entry.txt. Node 22, standard library only, no network, fully
// deterministic: the same sentence on every run.
//
// The entry must be exactly one sentence of 1–200 characters, so the line is
// written verbatim with no trailing newline and no extra output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your boss doesn't remember your late nights, only the one morning you were late.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
