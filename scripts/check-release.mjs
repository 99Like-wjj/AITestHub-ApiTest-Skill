import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { realpath } from 'node:fs/promises';
import { isAbsolute, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readSkillSource, root } from './skill-source.mjs';

const [platformBuild] = process.argv.slice(2);
assert(
  platformBuild && isAbsolute(platformBuild),
  'Pass the absolute path to the verified AITestHub server build.',
);
const domain = await realpath(
  join(platformBuild, 'packages/contracts/src/domain.js'),
);
const { apiCaseContentSchema } = await import(pathToFileURL(domain).href);
const { files } = await readSkillSource();
const fixture = JSON.parse(
  files.get('assets/synthetic-api-content.json').toString('utf8'),
);
const parsed = apiCaseContentSchema.safeParse(fixture);
if (!parsed.success)
  throw new Error(
    'Official API case example is invalid at ' +
      parsed.error.issues
        .map(({ path }) => path.join('.') || '(root)')
        .join(', '),
  );
execFileSync(
  process.execPath,
  [join(root, 'scripts/package-skill.mjs'), '--check'],
  {
    cwd: root,
    windowsHide: true,
    stdio: 'inherit',
  },
);
console.log(
  JSON.stringify({ officialExampleValid: true, businessRequests: 0 }),
);
