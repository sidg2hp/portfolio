import { mkdir, writeFile } from 'node:fs/promises';
import { publicApi } from '../src/content/public-api.ts';

const directory = new URL('../dist/api/', import.meta.url);
await mkdir(directory, { recursive: true });
await Promise.all(Object.entries(publicApi).map(([name, value]) =>
  writeFile(new URL(`${name}.json`, directory), JSON.stringify(value)),
));
