import { globSync, readFileSync } from 'node:fs';

const files = globSync([
  '.editorconfig', '.gitattributes', '.gitignore',
  '**/*.{bat,cmd,css,html,json,md,svg,yaml,yml}',
], { exclude: ['.next/**', 'build/**', 'coverage/**', 'docs/private/**', 'node_modules/**', 'out/**'] });

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const batch = /\.(bat|cmd)$/i.test(file);
  if (batch ? /(?<!\r)\n|\r(?!\n)/.test(text) : text.includes('\r')) {
    console.error(file, 'Expected', batch ? 'CRLF' : 'LF', 'line endings.');
    process.exitCode = 1;
  }
}
