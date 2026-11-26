// One Line, Lights Out — writes a single status update to /output/entry.txt.
// The line is plain and short (103 characters, inside the 1–200 gate), and
// carries its sadness in one small, exact detail: a reply left half-typed
// when the laptop lid clicks shut.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The lid clicks shut. My reply is still half-typed, the cursor blinking on the word I never got to send.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
