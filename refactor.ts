import { Project, SyntaxKind, Node } from "ts-morph";
import * as fs from "fs";

const mapping = JSON.parse(fs.readFileSync('pages_mapping.json', 'utf8'));
const project = new Project();
project.addSourceFilesAtPaths("src/app/**/page.tsx");

const skipPages = ['fast-track-bundles', 'points-calculator'];

for (const [slug, data] of Object.entries(mapping)) {
  if (skipPages.includes(slug)) continue;

  const file = project.getSourceFile(`src/app/${slug}/page.tsx`);
  if (!file) {
    console.log(`File not found for ${slug}`);
    continue;
  }

  // 1. Ensure import
  const hasImport = file.getImportDeclarations().some(imp => imp.getModuleSpecifierValue() === "@/hooks/use-cms");
  if (!hasImport) {
    file.addImportDeclaration({
      namedImports: ["useCms"],
      moduleSpecifier: "@/hooks/use-cms"
    });
  }

  // 2. Add hook call
  const defaultExport = file.getFunction(func => func.isDefaultExport());
  if (defaultExport) {
    const body = defaultExport.getBody();
    if (Node.isBlock(body)) {
      const statements = body.getStatements();
      const hasCmsData = statements.some(s => s.getText().includes('useCms'));
      if (!hasCmsData) {
        body.insertStatements(0, `const cmsData = useCms("${slug}") || {};\n  const content = cmsData.content || {};`);
      }
    }
  }

  const textToKey: Record<string, string> = {};
  for (const [key, value] of Object.entries(data as Record<string, string>)) {
    textToKey[value.trim()] = key;
  }

  const jsxTexts = file.getDescendantsOfKind(SyntaxKind.JsxText);
  for (const jsxText of jsxTexts) {
    const text = jsxText.getLiteralText().trim();
    if (textToKey[text]) {
      const key = textToKey[text];
      const val = (data as Record<string, string>)[key].replace(/"/g, '\\"').replace(/\n/g, '\\n');
      jsxText.replaceWithText(`{content.${key} || "${val}"}`);
    }
  }

  const stringLiterals = file.getDescendantsOfKind(SyntaxKind.StringLiteral);
  for (const strLit of stringLiterals) {
    // Only process if it's still in the tree
    if (strLit.wasForgotten()) continue;
    
    const text = strLit.getLiteralText().trim();
    if (textToKey[text]) {
      const key = textToKey[text];
      const val = (data as Record<string, string>)[key].replace(/"/g, '\\"').replace(/\n/g, '\\n');
      const parent = strLit.getParent();

      try {
        if (Node.isJsxAttribute(parent)) {
          parent.setInitializer(`{content.${key} || "${val}"}`);
        } else if (Node.isPropertyAssignment(parent)) {
          parent.setInitializer(`content.${key} || "${val}"`);
        }
      } catch(e) {
         // ignore
      }
    }
  }

  console.log(`Refactored ${slug}`);
}

project.saveSync();
console.log('Saved all files.');
