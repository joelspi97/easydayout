import colors from 'tailwindcss/colors';

const shades = Object.keys(colors).filter(name => typeof colors[name] === 'object');
const paletteUtility = new RegExp(
  `(?:^|[\\s:])(?:[a-z]+-)+(?:black|white|(?:${shades.join('|')})-\\d+)(?=[/!\\s]|$)`,
);

const noComments = {
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (comment.type !== 'Shebang') {
            context.report({ loc: comment.loc, message: 'Express intent through names and control flow instead of comments.' });
          }
        }
      },
    };
  },
};

const sortedDestructuring = {
  create(context) {
    return {
      ObjectPattern(node) {
        let previous;
        for (const property of node.properties) {
          if (property.type === 'RestElement' || property.computed) {
            previous = undefined;
            continue;
          }
          const name = property.key.name ?? String(property.key.value);
          if (previous > name && property.value.type !== 'AssignmentPattern') {
            context.report({
              message: `Destructure '${name}' before '${previous}'.`,
              node: property.key,
            });
          }
          previous = name;
        }
      },
    };
  },
};

const utilityClasses = {
  create(context) {
    function styleContext(node) {
      const ancestors = context.sourceCode.getAncestors(node);
      const attribute = ancestors.findLast(parent => parent.type === 'JSXAttribute');
      if (attribute) return attribute.name.name;
      if (/(?:^|[/\\])styles\.[cm]?[jt]sx?$/.test(context.filename)) return 'className';
      const variable = ancestors.findLast(parent => parent.type === 'VariableDeclarator');
      if (/(?:classes|className|styles)$/i.test(variable?.id.name)) return 'className';
    }

    function check(node, text) {
      if (/\dpx\b|(?:^|[\s:])-?[\w-]+-px(?=\s|$)/i.test(text)) {
        context.report({ message: 'Use rem or fluid lengths instead of pixel utilities.', node });
      }
      if (paletteUtility.test(text) || /(?:^|\[|\s|color:)(?:#[\da-f]{3,8}\b|(?:rgb|hsl|oklch)a?\()/i.test(text)) {
        context.report({ message: 'Use a semantic Tailwind colour from the shared theme.', node });
      }
    }

    return {
      Literal(node) {
        if (typeof node.value === 'string' && ['style', 'className'].includes(styleContext(node))) {
          check(node, node.value);
        }
      },
      TemplateLiteral(node) {
        const attribute = styleContext(node);
        if (!['style', 'className'].includes(attribute)) return;
        for (const part of node.quasis) {
          check(part, part.value.raw);
        }
        if (attribute === 'className' && node.quasis.some(part => !part.tail && /[\w:-]+-$|\[[^\]]*$/.test(part.value.raw))) {
          context.report({ message: 'Choose complete Tailwind classes instead of interpolating a utility name.', node });
        }
      },
    };
  },
};

export const project = {
  rules: {
    'no-comments': noComments,
    'sorted-destructuring': sortedDestructuring,
    'utility-classes': utilityClasses,
  },
};
