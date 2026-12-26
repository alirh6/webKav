import assert from "node:assert/strict";
import { mkdtempDisposable } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { catalog, collect } from "./catalog.mjs";
import { publish, readActive } from "./storage.mjs";
import { interruptPublication } from "./interrupt.mjs";

const temporary = await mkdtempDisposable(join(tmpdir(), "webkav-price-"));
try {
  const file = join(temporary.path, "catalog.sqlite");
  const first = await collect(catalog(1));
  assert.equal(publish(file, first), "published");
  assert.deepEqual(readActive(file), first);
  console.log("v1 published:", first.rows.map((row) => row.rials).join(","));

  const incomplete = catalog(2);
  incomplete[1].status = 503;
  await assert.rejects(collect(incomplete), /HTTP 503/);
  assert.deepEqual(readActive(file), first);
  console.log("page 2 unavailable: v1 retained");

  const second = await collect(catalog(2));
  for (const point of ["first-row", "head", "committed"]) {
    await interruptPublication(file, second, point);
    const restored = readActive(file);
    assert.deepEqual(restored, point === "committed" ? second : first);
    console.log(point + " -> visible v" + restored.revision);
  }
  assert.equal(publish(file, second), "replay");
  assert.deepEqual(readActive(file), second);
  console.log("replay: no new effects");
  for (const row of second.rows) {
    const previous = first.rows.find((prior) => prior.seller === row.seller && prior.sku === row.sku);
    console.log(row.seller + "/" + row.sku, row.rials - previous.rials, "IRR");
  }
} finally {
  await temporary.remove();
}
