import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../template/', import.meta.url));
const dirs = readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
const missing = [];
for (const dir of dirs) {
  for (const file of ['index.html', 'blog.html', 'DESIGN.md', 'assets/og.png']) {
    if (!existsSync(join(root, dir, file))) missing.push(`${dir}/${file}`);
  }
  const html = readFileSync(join(root, dir, 'index.html'), 'utf8');
  for (const fragment of ['<title>', 'description', 'og:image', 'blog.html']) {
    if (!html.includes(fragment)) missing.push(`${dir}/index.html missing ${fragment}`);
  }
}
if (dirs.length !== 20 || missing.length) {
  console.error(JSON.stringify({ templates: dirs.length, missing }, null, 2));
  process.exit(1);
}
console.log(`Verified ${dirs.length} complete templates.`);
