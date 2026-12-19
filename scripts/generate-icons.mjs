#!/usr/bin/env node
/**
 * Generates src/icons/ TypeScript files from the installed lucide npm package.
 * Run via: npm run build:icons
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LUCIDE_ESM_DIR = path.resolve(ROOT, 'node_modules/lucide/dist/esm');
const ICONS_ESM_DIR = path.join(LUCIDE_ESM_DIR, 'icons');
const ICONS_AND_ALIASES = path.join(LUCIDE_ESM_DIR, 'iconsAndAliases.mjs');
const LEGACY_SLUGS_FILE = path.resolve(__dirname, 'legacy-icon-slugs.json');
const OUT_DIR = path.resolve(ROOT, 'src/icons');

const toPascalCase = (str) =>
  str.replace(/(^|[-_])(\w)/g, (_, __, c) => c.toUpperCase());

function iconFileContent(componentName, iconName, iconNode) {
  return `import createLucideIcon from '../createLucideIcon.js';
import type { IconNode } from '../types.js';

const iconNode: IconNode = ${JSON.stringify(iconNode)};

/**
 * @component @name ${componentName}
 * @see https://lucide.dev/icons/${iconName}
 */
const ${componentName} = createLucideIcon('${iconName}', iconNode);

export default ${componentName};
`;
}

function aliasFileContent(componentName, aliasName, canonicalName, iconNode) {
  return `import createLucideIcon from '../createLucideIcon.js';
import type { IconNode } from '../types.js';

const iconNode: IconNode = ${JSON.stringify(iconNode)};

/**
 * @component @name ${componentName}
 * @see https://lucide.dev/icons/${canonicalName}
 * @deprecated Lucide renamed this icon to \`${canonicalName}\`. Import
 * \`@gyeonghokim/lucide-lit/icons/${canonicalName}\` and use
 * \`<lucide-${canonicalName}>\` instead. This alias keeps
 * \`<lucide-${aliasName}>\` working for existing code.
 */
const ${componentName} = createLucideIcon('${aliasName}', iconNode);

export default ${componentName};
`;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const iconFiles = fs
    .readdirSync(ICONS_ESM_DIR)
    .filter((f) => f.endsWith('.mjs') && !f.endsWith('.map.mjs'));

  const exports = [];
  // Maps each icon node (by identity) to its canonical Lucide slug, so that
  // aliases from iconsAndAliases.mjs can be traced back to their icon file.
  const canonicalSlugByNode = new Map();

  for (const file of iconFiles) {
    const iconName = file.replace(/\.mjs$/, '');
    const componentName = toPascalCase(iconName);
    // Use the Lucide source slug (already kebab-case) as the filename.
    // Deriving kebab-case from PascalCase loses information for names
    // like arrow-down-a-z (→ arrow-down-az), arrow-down-0-1 (→ arrow-down01),
    // and axis-3d (→ axis3d).
    const fileName = iconName;

    const mod = await import(pathToFileURL(path.join(ICONS_ESM_DIR, file)).href);
    const iconNode = mod.default;
    canonicalSlugByNode.set(iconNode, iconName);

    const tsContent = iconFileContent(componentName, iconName, iconNode);
    fs.writeFileSync(path.join(OUT_DIR, `${fileName}.ts`), tsContent, 'utf-8');

    exports.push(`export { default as ${componentName} } from './${fileName}.js';`);
  }

  // Lucide renames icons and keeps the old names only as PascalCase aliases
  // (for example `CircleAlert` for `circle-exclamation-point`), so the old
  // slug disappears from dist/esm/icons. Every slug this package has already
  // published is listed in legacy-icon-slugs.json; generate an alias module
  // for each one that is no longer a canonical icon, so existing
  // `./icons/<slug>` imports and `<lucide-<slug>>` tags keep working.
  const legacySlugs = JSON.parse(fs.readFileSync(LEGACY_SLUGS_FILE, 'utf-8'));
  const iconsAndAliases = await import(pathToFileURL(ICONS_AND_ALIASES).href);
  const canonicalSlugs = new Set(canonicalSlugByNode.values());
  const unresolved = [];
  let aliasCount = 0;

  for (const aliasName of legacySlugs) {
    if (canonicalSlugs.has(aliasName)) continue;

    const componentName = toPascalCase(aliasName);
    const iconNode = iconsAndAliases[componentName];
    const canonicalName = iconNode && canonicalSlugByNode.get(iconNode);

    if (!canonicalName) {
      unresolved.push(aliasName);
      continue;
    }

    const tsContent = aliasFileContent(componentName, aliasName, canonicalName, iconNode);
    fs.writeFileSync(path.join(OUT_DIR, `${aliasName}.ts`), tsContent, 'utf-8');

    exports.push(`export { default as ${componentName} } from './${aliasName}.js';`);
    aliasCount += 1;
  }

  if (unresolved.length > 0) {
    throw new Error(
      `These previously published icons are no longer in lucide, not even as aliases: ${unresolved.join(', ')}. ` +
        'Removing them would break existing imports; handle this as a breaking change.',
    );
  }

  fs.writeFileSync(
    path.join(OUT_DIR, 'index.ts'),
    exports.join('\n') + '\n',
    'utf-8',
  );

  console.log(
    `Generated ${exports.length - aliasCount} icons and ${aliasCount} legacy aliases in src/icons/`,
  );
}

main().catch((e) => { console.error(e); process.exit(1); });
