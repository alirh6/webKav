import { report } from './lab.mjs';

const ids = Array.from({ length: 10 }, (_, n) => `P-0${11 + n}`);
const args = process.argv.slice(2);
if (args.length > 1 || (args.length && !ids.includes(args[0]))) {
  console.error('Usage: node projects/11/run.mjs [P-011 … P-020]');
  process.exitCode = 2;
} else {
  for (const id of args.length ? args : ids) {
    try {
      const { acceptance } = await import(`./${id}.mjs`);
      await report(id, acceptance);
    } catch (error) {
      console.error(`${id}: acceptance failed (${error.name}); rerun node projects/11/${id}.mjs for details`);
      process.exitCode = 1;
    }
  }
}
