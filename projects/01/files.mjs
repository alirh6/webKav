import { mkdtemp, rm, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export async function html(moduleUrl) {
  const file = new URL('fixture.html', moduleUrl);
  if ((await stat(file)).size > 64 * 1024) throw new Error('fixture too large');
  return readFile(file, 'utf8');
}

// Real disk I/O, isolated per execution, including concurrent invocations.
export async function temporary(work) {
  const path = await mkdtemp(fileURLToPath(new URL('./.lab-', import.meta.url)));
  try {
    return await work(path);
  } finally {
    await rm(path, { recursive: true, force: true });
  }
}
