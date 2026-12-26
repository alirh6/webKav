const ids = ['P-021', 'P-022', 'P-023', 'P-024', 'P-025', 'P-A', 'P-B', 'P-C', 'P-D', 'P-E'];
const args = process.argv.slice(2);
// The last five catalog entries have letter IDs; also accept their ordinal aliases.
const aliases = new Map(ids.map((id, i) => [`P-0${21 + i}`, id]));
const selected = aliases.get(args[0]) ?? args[0];
if (args.length > 1 || (args.length && !ids.includes(selected))) {
  console.error(`Usage: node projects/21/run.mjs [${ids.join(' | ')}]`);
  process.exitCode = 2;
} else {
  for (const id of args.length ? [selected] : ids) {
    try {
      const { main } = await import(`./${id}.mjs`);
      await main();
    } catch (error) {
      console.error(`${id}: acceptance failed (${error.name}); run node projects/21/${id}.mjs for details`);
      process.exitCode = 1;
    }
  }
}
