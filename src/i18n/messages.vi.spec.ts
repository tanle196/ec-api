import * as fs from 'node:fs';
import * as path from 'node:path';
import * as ts from 'typescript';
import { translateMessage } from './translate';

/**
 * Every message passed to `new XxxException(...)` (and `message:` response
 * literals) in src must have a Vietnamese translation in messages.vi.ts.
 * Template-literal placeholders are filled with a sample value.
 */
function collectMessages(dir: string, out: Set<string>): Set<string> {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) collectMessages(file, out);
    else if (file.endsWith('.ts') && !file.endsWith('.spec.ts')) {
      const sf = ts.createSourceFile(
        file,
        fs.readFileSync(file, 'utf8'),
        ts.ScriptTarget.Latest,
        true,
      );
      const visit = (node: ts.Node) => {
        let arg: ts.Node | undefined;
        if (
          ts.isNewExpression(node) &&
          /Exception$/.test(node.expression.getText(sf))
        ) {
          arg = node.arguments?.[0];
        } else if (
          ts.isPropertyAssignment(node) &&
          node.name.getText(sf) === 'message'
        ) {
          arg = node.initializer;
        }
        if (
          arg &&
          (ts.isStringLiteral(arg) || ts.isNoSubstitutionTemplateLiteral(arg))
        ) {
          out.add(arg.text);
        } else if (arg && ts.isTemplateExpression(arg)) {
          out.add(
            arg.head.text +
              arg.templateSpans.map((s) => 'x1' + s.literal.text).join(''),
          );
        }
        ts.forEachChild(node, visit);
      };
      visit(sf);
    }
  }
  return out;
}

describe('VI_MESSAGES coverage', () => {
  const srcDir = path.resolve(__dirname, '..');
  const messages = [...collectMessages(srcDir, new Set())];

  it('finds the thrown messages', () => {
    expect(messages.length).toBeGreaterThan(100);
  });

  it.each(messages)('translates %p', (message) => {
    expect(translateMessage(message, 'vi')).not.toBe(message);
  });
});
