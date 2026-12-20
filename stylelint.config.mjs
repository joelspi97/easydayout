import { existsSync, readFileSync } from 'node:fs';
import stylelint from 'stylelint';

const paletteFile = new URL('./docs/private/design/palette.json', import.meta.url);
const palette = existsSync(paletteFile) ? JSON.parse(readFileSync(paletteFile, 'utf8')) : {};
const ruleName = 'project/theme';
const theme = stylelint.createPlugin(ruleName, () => (root, result) => {
  function report(node, message) {
    stylelint.utils.report({ message, node, result, ruleName });
  }

  const tokens = new Map();
  root.walkAtRules('theme', block => {
    let previous;
    block.each(node => {
      if (node.type !== 'decl') return;
      tokens.set(node.prop, node);
      if (previous > node.prop) report(node, 'Alphabetise theme tokens.');
      previous = node.prop;
    });
  });

  if (/[/\\]src[/\\]app[/\\]globals\.css$/.test(root.source.input.file ?? '')) {
    for (const [name, value] of Object.entries(palette)) {
      const token = '--color-' + name.replace(/[A-Z]/g, '-$&').toLowerCase();
      const declaration = tokens.get(token);
      if (declaration?.value.toLowerCase() !== value.toLowerCase()) {
        report(declaration ?? root, `Set ${token} to ${value} to match palette.json.`);
      }
    }
  }

  root.walkDecls(node => {
    if (node.prop === 'font-size' && ['html', ':root'].includes(node.parent.selector) &&
        !['100%', '1rem', 'medium'].includes(node.value)) {
      report(node, 'Keep the browser root font size.');
    }
    if (node.parent.name === 'theme' && node.prop.startsWith('--color-')) return;
    if (/(?:^|[\s,(])(?:#[\da-f]{3,8}\b|(?:rgb|hsl|oklch)a?\()/i.test(node.value)) {
      report(node, 'Use a semantic colour from the shared theme.');
    }
  });
});

const config = {
  ignoreDisables: true,
  plugins: ['stylelint-order', theme],
  rules: {
    'color-named': 'never',
    'color-no-invalid-hex': true,
    'comment-pattern': ['(?!)', { message: 'Keep stylesheets free of comments.' }],
    'declaration-block-no-shorthand-property-overrides': true,
    'declaration-property-value-disallowed-list': { outline: ['none', '0'] },
    'order/properties-alphabetical-order': true,
    'project/theme': true,
    'unit-disallowed-list': ['px'],
  },
};

export default config;
