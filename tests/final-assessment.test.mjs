import { describe, test, expect } from "vitest";
import { execFile } from "node:child_process";
import { mkdtempDisposable, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { promisify } from "node:util";
import { startAssessment } from "../fixtures/assessment/final-v1/service.mjs";
import { solveExam, stationNames, notices, combine } from "../fixtures/assessment/final-v1/reference.mjs";
import { checkReport, reportLimit } from "../src/reader/report-checker.js";
import { catalog, parsePage } from "../projects/integrated/catalog.mjs";

const execute = promisify(execFile);
async function simulated(run) {
  let now = 0;
  return solveExam({ run, clock: () => now, pause: async (delay) => { now += delay; } });
}
const grade = (report) => checkReport("final", JSON.stringify(report));
const update = (report, change) => {
  const edited = structuredClone(report);
  change(edited);
  return edited;
};

describe("F-001: self-contained regional weather observatory", () => {
  test.each([1, 2, 3, 4])("recovers from the scheduled interruption for run %s", async (run) => {
    const { report, attempts } = await simulated(run);
    expect(attempts).toHaveLength(12);
    const failed = attempts.findIndex((event) => event.status === 503);
    expect(failed).toBeGreaterThanOrEqual(5);
    expect(attempts[failed].retryMs).toBe(1000);
    expect(attempts[failed + 1]).toMatchObject({ status: 200, path: attempts[failed].path, attempt: 2 });
    expect(attempts.filter((item) => item.status === 200)).toHaveLength(11);
    expect(report.rounds.map(({ validCount, sumMm }) => [validCount, sumMm])).toEqual([[3, 21], [2, 13]]);
    expect(grade(report)).toEqual({ matches: true, issues: [], implementation: "not-executed", independentReview: "not-performed" });
  });
  test("keeps automatic checks separate from mastery and rejects silent omissions", async () => {
    const { report } = await simulated(2);
    const changed = update(report, (data) => {
      data.rounds.reverse();
      for (const round of data.rounds) for (const row of round.stations.reverse()) row.samples.reverse();
    });
    expect(grade(changed).matches).toBe(true);
    const mutations = [
      [(data) => { data.rounds[1].stations[1] = data.rounds[1].stations[0]; }, ".stations[SW-02]"],
      [(data) => { data.rounds[0].stations[2].mm = null; }, "[EA-03].mm"],
      [(data) => { data.rounds[0].stations[1].samples.pop(); }, "[SW-02].samples"],
      [(data) => { data.rounds[0].stations[3].mm = 0; }, "[WT-04].mm"],
      [(data) => { data.rounds[1].stations.find(({ id }) => id === "WT-04").notices.push("hold-west-2"); }, "[WT-04].notices"],
      [(data) => { data.rounds[1].stations.find(({ id }) => id === "SW-02").status = "valid"; }, "[SW-02].status"],
      [(data) => { data.rounds[1].stations.find(({ id }) => id === "BR-05").samples[0].raw = "0"; }, "samples[2].raw"],
      [(data) => { data.document.bytes--; }, ".document.bytes"],
      [(data) => { data.document.sha256 = "not-read"; }, ".document.sha256"],
      [(data) => { data.approved = true; }, "$"],
    ];
    for (const [mutate, field] of mutations) {
      const result = grade(update(report, mutate));
      expect(result.matches, field).toBe(false);
      expect(result.issues.some(({ path }) => path.includes(field)), field).toBe(true);
    }
  });
  test("publishes a permission manifest for three distinct loopback origins and enforces the request budget", async () => {
    let now = 0;
    const session = await startAssessment({ run: 4, clock: () => now });
    try {
      const { origins, rounds, permission } = session.manifest;
      expect(new Set(Object.values(origins)).size).toBe(3);
      for (const origin of Object.values(origins)) expect(new URL(origin).hostname).toBe("127.0.0.1");
      const manifest = await fetch(origins.catalog + "/manifest.json");
      expect(await manifest.json()).toEqual(session.manifest);
      const request = async (url) => {
        const response = await fetch(url);
        await response.arrayBuffer();
        return response;
      };
      expect((await request(rounds[1].first)).headers.get("retry-after")).toBe("1");
      now = 999;
      expect((await request(rounds[1].first)).status).toBe(503);
      now = 1000;
      expect((await request(rounds[1].first)).status).toBe(200);
      for (let count = 4; count < permission.maxRequests; count++) expect((await request(rounds[0].catalog)).status).toBe(200);
      expect((await request(rounds[0].catalog)).status).toBe(429);
      expect(session.events()).toHaveLength(permission.maxRequests);
      now = permission.durationMinutes * 60000;
      expect((await request(rounds[0].catalog)).status).toBe(410);
    } finally {
      await session.close();
      await session.close();
    }
  });
  test("does not interpret an unknown structure or inconsistent identity as an empty report", () => {
    expect(() => stationNames('<main data-round="1"><div></div></main>', 1)).toThrow(/structure/);
    expect(() => stationNames('<main data-round="1"></main>', 2)).toThrow(/round/);
    const part = '<item><guid>same</guid><category>hold</category><wk:station>NW-01</wk:station></item>';
    const xml = '<rss xmlns:wk="urn:webkav:station"><channel><wk:round>2</wk:round>' + part + part.replace("hold", "info") + '</channel></rss>';
    expect(() => notices(xml, 2)).toThrow(/conflict/);
    const names = new Map([["NW-01", "شمال"]]);
    const state = { round: 1, items: [{ id: "NW-01", state: "active" }] };
    expect(() => combine(1, names, state, [], [])).toThrow(/observations/);
    expect(() => combine(2, names, state, [], [])).toThrow(/coverage/);
    expect(() => combine(1, names, state, [{ id: "EA-03", raw: "0", page: 1 }], [])).toThrow(/coverage/);
  });
  test("the checker CLI distinguishes matching, mismatched and absent reports", { timeout: 20000 }, async () => {
    const work = await mkdtempDisposable(join(tmpdir(), "webkav-exam-"));
    const invoke = () => execute(process.execPath, [resolve("scripts/check-submission.mjs"), "final", "trial.json"],
      { cwd: work.path, timeout: 5000, windowsHide: true });
    try {
      await expect(invoke()).rejects.toMatchObject({ code: 2 });
      const path = join(work.path, "trial.json");
      await writeFile(path, "{}");
      await expect(invoke()).rejects.toMatchObject({ code: 1 });
      const { report } = await simulated(3);
      await writeFile(path, JSON.stringify(report));
      expect(JSON.parse((await invoke()).stdout).matches).toBe(true);
    } finally {
      await work.remove();
    }
  });
});

describe("Local answer contracts", () => {
  test("checks the independent four-offer price extension against the two catalog revisions", () => {
    function variant(revision) {
      const pages = catalog(revision);
      const raw = revision === 1 ? "8100" : "8000";
      const extra = '<article data-seller="coop" data-sku="dates"><span class="price" data-unit="TOMAN">' + raw + '</span></article>';
      pages[1].body = pages[1].body.replace("</main>", extra + "</main>");
      return pages.flatMap(({ body }, index) => parsePage(body, index + 1).rows);
    }
    const first = variant(1);
    const offers = variant(2).map(({ seller, sku, raw, unit, page, rials }) => {
      const previous = first.find((row) => row.seller === seller && row.sku === sku);
      return { key: seller + "/" + sku, page, raw, unit, rials, change: rials - previous.rials };
    }).reverse();
    const report = { revision: 2, offers, activeAfterPartial: 1, historyBeforeCommit: 4, historyAfterReplay: 8 };
    expect(checkReport("price", JSON.stringify(report)).matches).toBe(true);
    for (const key of ["rials", "raw", "change", "unit", "page", "key"]) {
      const edited = update(report, (data) => { data.offers[0][key] = null; });
      expect(checkReport("price", JSON.stringify(edited)).matches, key).toBe(false);
    }
    expect(checkReport("price", JSON.stringify({ ...report, historyAfterReplay: 12 })).matches).toBe(false);
  });
  test.each(['{"raw":0,"r\\u0061w":1}', '{"key":{"same":1,"same":1}}'])('catches duplicate object fields before losing their evidence: %s', (input) => {
    expect(checkReport("final", input).issues[0].message).toMatch(/بیش از یک بار/);
  });
  test.each(["{", "null", "[]", "false", '"{ignored}"', '{"note":"a:b"}', "1e-999", "9007199254740993", "۱".repeat(reportLimit)])("does not accept a malformed or invalid report %#", (input) => {
    expect(checkReport("final", input).matches).toBe(false);
  });
});
