import fs from 'node:fs';
import path from 'node:path';

const ENTRY_TEXT = 'v1.4.2: Crisper drawer auto-transforms organic spinach into grey liquid slime exactly 72 hours post-purchase.';

async function main() {
  const outputDir = '/output';
  const outputPath = path.join(outputDir, 'entry.txt');

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, ENTRY_TEXT, 'utf-8');

  console.log(`Successfully wrote entry to ${outputPath}`);
  console.log(`Character count: ${ENTRY_TEXT.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
