import fs from 'node:fs/promises';
import path from 'node:path';

// Wins on unique concrete habit specificity, 72-hour exactness, and flat unflattering release-note tone.
const ENTRY_TEXT = 'v1.4.2: Crisper drawer auto-transforms organic spinach into grey liquid slime exactly 72 hours post-purchase.';

async function main() {
  const outputDir = path.join('/', 'output');
  const outputPath = path.join(outputDir, 'entry.txt');

  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(outputPath, ENTRY_TEXT, 'utf-8');

  console.log(`Successfully wrote entry to ${outputPath}`);
  console.log(`Character count: ${ENTRY_TEXT.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
