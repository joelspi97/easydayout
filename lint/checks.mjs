import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ESLint } from 'eslint';
import stylelint from 'stylelint';

const eslint = new ESLint();

async function rules(code, filePath = 'src/example.tsx') {
  const [report] = await eslint.lintText(code, { filePath });
  assert.equal(report.fatalErrorCount, 0, JSON.stringify(report.messages));
  return report.messages.map(({ ruleId }) => ruleId);
}

test('JSX text permits apostrophes while strings use single quotes', async () => {
  assert.deepEqual(await rules('<p title="Title">What\'s next?</p>;'), []);
  assert.ok((await rules('<p>"Hello"</p>;')).includes('react/no-unescaped-entities'));
  assert.ok((await rules('export const city: string = "Sydney";')).includes('@stylistic/quotes'));
});

test('shared modules require named exports and Next entry points accept defaults', async () => {
  const code = 'export default function Home(): null { return null; }';
  assert.ok((await rules(code)).includes('no-restricted-exports'));
  assert.deepEqual(await rules(code, 'src/app/trips/page.tsx'), []);
  assert.deepEqual(await rules(code, 'src/app/layout.tsx'), []);
});

test('typing and alphabetical ordering include nested types and destructured properties', async () => {
  const errors = await rules('export function read({ z, a }: { z: string; a: string }) { const item = { z, a }; return item; }');
  for (const rule of [
    '@typescript-eslint/explicit-function-return-type',
    '@typescript-eslint/member-ordering',
    '@typescript-eslint/typedef',
    'project/sorted-destructuring',
    'sort-keys',
  ]) assert.ok(errors.includes(rule), rule);
  assert.deepEqual(await rules('export const { a, b, ...rest }: Options = input;'), []);
  assert.ok((await rules('export const value: string = input as unknown as string;')).includes('no-restricted-syntax'));
});

test('comments, CRLF and focused or skipped tests fail lint', async () => {
  const errors = await rules('// ignored\r\ntest.only(); test.skip();');
  assert.ok(errors.includes('project/no-comments'));
  assert.ok(errors.includes('@stylistic/linebreak-style'));
  assert.equal(errors.filter(rule => rule === 'no-restricted-syntax').length, 2);
});

test('image descriptions and keyboard access are checked', async () => {
  assert.ok((await rules('<Image src="/a.png" />;')).includes('jsx-a11y/alt-text'));
  assert.deepEqual(await rules('import Image from \'next/image\'; <Image alt="" src="/a.png" />;'), []);
  assert.ok((await rules('<div onClick={open}>Open</div>;')).includes('jsx-a11y/click-events-have-key-events'));
});

test('Tailwind checks distinguish horizontal padding from pixel lengths', async () => {
  assert.deepEqual(await rules('<p className="px-4 text-primary w-[2rem]" />;'), []);
  for (const code of [
    '<p className="w-[12px]" />;',
    '<p className="bg-[#00843d]" />;',
    '<p className="hover:bg-green-600" />;',
    '<p style={{ margin: \'10px\' }} />;',
    '<p className={`bg-${colour}`} />;',
  ]) assert.ok((await rules(code)).includes('project/utility-classes'), code);
  assert.deepEqual(await rules('export const id: string = `item-${index}`;'), []);
});

test('stylesheets enforce ordering, theme colours and relative units', async () => {
  const { results } = await stylelint.lint({
    code: '@theme { --z: 1rem; --a: 2rem; } a { width: 1px; color: #fff; }',
    codeFilename: 'src/app/example.css',
  });
  const warnings = results[0].warnings.map(({ rule }) => rule);
  assert.ok(warnings.includes('order/properties-alphabetical-order'));
  assert.ok(warnings.includes('unit-disallowed-list'));
  assert.equal(warnings.filter(rule => rule === 'project/theme').length, 2);
});

test('root font-size overrides and hidden focus outlines fail lint', async () => {
  const { results } = await stylelint.lint({
    code: 'html { font-size: 62.5%; } a:focus { outline: none; }',
    codeFilename: 'src/app/example.css',
  });
  const warnings = results[0].warnings.map(({ rule }) => rule);
  assert.ok(warnings.includes('project/theme'));
  assert.ok(warnings.includes('declaration-property-value-disallowed-list'));
});
