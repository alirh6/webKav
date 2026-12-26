import { DatabaseSync } from "node:sqlite";
import { validateSnapshot } from "./catalog.mjs";

const activeQuery = `SELECT offers.revision, seller, sku, raw, unit, rials, page
  FROM head JOIN offers ON head.revision = offers.revision
  WHERE head.singleton = 1 ORDER BY page, seller DESC, sku`;

function active(db) {
  const entries = db.prepare(activeQuery).all();
  if (!entries.length) return null;
  return validateSnapshot({
    revision: entries[0].revision,
    rows: entries.map(({ seller, sku, raw, unit, rials, page }) => ({ seller, sku, raw, unit, rials, page })),
  });
}

export function readActive(file) {
  const db = new DatabaseSync(file);
  try {
    return active(db);
  } finally {
    db.close();
  }
}

function sameRows(saved, proposed) {
  return saved.every((item) => proposed.some((other) =>
    item.seller === other.seller && item.sku === other.sku && item.raw === other.raw &&
    item.unit === other.unit && item.rials === other.rials && item.page === other.page));
}

export function publish(file, input, reached = () => {}) {
  const { revision, rows } = validateSnapshot(input);
  const db = new DatabaseSync(file, { enableForeignKeyConstraints: true });
  try {
    db.exec(`CREATE TABLE IF NOT EXISTS snapshots (revision INTEGER PRIMARY KEY CHECK(revision > 0)) STRICT;
      CREATE TABLE IF NOT EXISTS offers (
        revision INTEGER NOT NULL REFERENCES snapshots(revision),
        seller TEXT NOT NULL, sku TEXT NOT NULL, raw TEXT NOT NULL,
        unit TEXT NOT NULL CHECK(unit IN ('IRR','TOMAN')),
        rials INTEGER NOT NULL CHECK(rials > 0), page INTEGER NOT NULL CHECK(page IN (1,2)),
        PRIMARY KEY (revision, seller, sku)
      ) STRICT;
      CREATE TABLE IF NOT EXISTS head (
        singleton INTEGER PRIMARY KEY CHECK(singleton = 1),
        revision INTEGER NOT NULL REFERENCES snapshots(revision)
      ) STRICT;`);
    db.exec("BEGIN IMMEDIATE");
    const previous = active(db);
    if (previous && revision < previous.revision) throw Error("stale revision");
    if (previous?.revision === revision) {
      if (!sameRows(previous.rows, rows)) throw Error("conflict at existing revision");
      db.exec("ROLLBACK");
      return "replay";
    }
    db.prepare("INSERT INTO snapshots VALUES (?)").run(revision);
    const insert = db.prepare("INSERT INTO offers (revision, seller, sku, raw, unit, rials, page) VALUES (?, ?, ?, ?, ?, ?, ?)");
    for (const [index, row] of rows.entries()) {
      insert.run(revision, row.seller, row.sku, row.raw, row.unit, row.rials, row.page);
      if (index === 0) reached("first-row");
    }
    db.prepare(`INSERT INTO head VALUES (1, ?)
      ON CONFLICT(singleton) DO UPDATE SET revision = excluded.revision`).run(revision);
    reached("head");
    db.exec("COMMIT");
    reached("committed");
    return "published";
  } catch (error) {
    if (db.isTransaction) db.exec("ROLLBACK");
    throw error;
  } finally {
    db.close();
  }
}
