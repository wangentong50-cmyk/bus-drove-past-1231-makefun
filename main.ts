import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I saw you waving, but my mirror was fogged with wet umbrellas, Mrs. Chen had pulled the cord for the next stop, and braking then would have delivered my standing passengers into the fare box.";

// Gate: one sentence only, 1-280 characters. "Mrs." is an abbreviation,
// so sentence-ending punctuation is counted after removing it.
const withoutAbbreviations = excuse.replace("Mrs.", "Mrs");
const sentenceEndings = withoutAbbreviations.match(/[.!?]+(?=\s|$)/g) ?? [];
if (excuse.length < 1 || excuse.length > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${excuse.length}`);
}
if (sentenceEndings.length !== 1 || !excuse.endsWith(".")) {
  throw new Error(`expected exactly one sentence, found ${sentenceEndings.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n");
console.log(excuse);
