// Fails the build if any post references a local image that was never added to public/.
// Markdown images only: ![alt](/images/...). Remote URLs (http/https) and inline data: URIs are
// skipped, since those are not files this repo is expected to serve.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const blogDir = path.join(root, 'src/content/blog');
const publicDir = path.join(root, 'public');

const files = readdirSync(blogDir).filter((f) => f.endsWith('.md'));
const imageRef = /!\[[^\]]*\]\((\/[^)\s]+)\)/g;

let missing = 0;
for (const file of files) {
  const text = readFileSync(path.join(blogDir, file), 'utf8');
  for (const match of text.matchAll(imageRef)) {
    const ref = match[1];
    const onDisk = path.join(publicDir, ref);
    if (!existsSync(onDisk)) {
      console.error(`Missing image: ${ref} referenced in ${file}`);
      missing++;
    }
  }
}

if (missing > 0) {
  console.error(`\n${missing} missing image(s) referenced by a post. Add the file(s) to public/ or fix the path before building.`);
  process.exit(1);
}
