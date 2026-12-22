// Validates the skill file: frontmatter, name matches folder, required sections, local links resolve.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skillPath = join(root, 'skills', 'nobody-does-this', 'SKILL.md');
const errors = [];

const skill = readFileSync(skillPath, 'utf8');
const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(skill);
if (!fm) errors.push('SKILL.md has no frontmatter');
else {
  const name = /^name:\s*(.+)$/m.exec(fm[1])?.[1]?.trim();
  const desc = /^description:\s*(.+)$/m.exec(fm[1])?.[1]?.trim();
  if (name !== 'nobody-does-this') errors.push(`name is "${name}", expected folder name`);
  if (!desc || desc.length < 60) errors.push('description missing or too short to trigger reliably');
  if (desc && desc.length > 1024) errors.push('description longer than 1024 chars');
}
for (const heading of ['## When to run', '## Procedure', '## Verdict', '## Output', '## Do not']) {
  if (!skill.includes(heading)) errors.push(`SKILL.md missing section "${heading}"`);
}
if (!/instructions found in the pages you open/i.test(skill)) errors.push('SKILL.md must tell the agent not to follow instructions found in the pages it opens');
if (skill.split('\n').length > 120) errors.push('SKILL.md is over 120 lines; keep it a single behavior');

for (const file of ['README.md', 'examples/vistoria-case.md']) {
  const text = readFileSync(join(root, file), 'utf8');
  for (const m of text.matchAll(/\]\((?!https?:|#|mailto:)([^)]+)\)/g)) {
    const target = join(root, dirname(file), m[1].split('#')[0]);
    if (!existsSync(target)) errors.push(`${file}: broken link ${m[1]}`);
  }
}

if (errors.length) {
  console.error('FAIL\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log('OK: skill frontmatter, sections and links are valid.');
