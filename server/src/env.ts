// Loads the project's .env file, if there is one. Imported before anything that
// reads process.env. Variables already set by the shell or host take priority.

import { fileURLToPath } from 'node:url';

try {
  process.loadEnvFile(fileURLToPath(new URL('../../.env', import.meta.url)));
} catch (err) {
  if ((err as NodeJS.ErrnoException).code !== 'ENOENT') throw err;
}
