import { setTimeout as pauseFor } from "node:timers/promises";
import { load } from "cheerio";
import { z } from "zod";
import { digest } from "../../../projects/21/lab.mjs";
import { startAssessment } from "./service.mjs";

const stationId = z.string().regex(/^[A-Z]{2}-[0-9]{2}$/);
const statePage = z.strictObject({
  round: z.int().positive(), items: z.array(z.strictObject({
    id: stationId, state: z.enum(["active", "maintenance"]),
  })).min(1).max(32),
});
const readingPage = z.strictObject({
  round: z.int().positive(), next: z.string().min(1).max(64).nullable(),
  items: z.array(z.strictObject({
    id: stationId, raw: z.string().regex(/^[0-9۰-۹٠-٩]{1,4}$/).nullable(), unit: z.literal("mm"),
  })).max(32),
});
const decode = (bytes) => new TextDecoder("utf-8", { fatal: true }).decode(bytes);

function scopedReader(manifest, pause) {
  const budget = manifest.permission;
  const allowed = new Set([manifest.pdf.url, ...manifest.rounds.flatMap(({ catalog, states, first, feed }) => [catalog, states, first, feed])]);
  const counts = new Map();
  const attempts = [];
  async function read(url, type) {
    if (!allowed.has(url)) throw Error("outside scope");
    while (attempts.length < budget.maxRequests && (counts.get(url) ?? 0) < budget.attemptsPerUrl) {
      counts.set(url, (counts.get(url) ?? 0) + 1);
      const started = performance.now();
      const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(5000) });
      const event = { path: new URL(url).pathname, status: response.status, attempt: counts.get(url) };
      attempts.push(event);
      try {
        if (response.status === 503 && response.headers.get("retry-after") === "1") {
          await response.body?.cancel();
          if (counts.get(url) === budget.attemptsPerUrl || attempts.length === budget.maxRequests) break;
          event.retryMs = 1000;
        } else {
          const media = response.headers.get("content-type")?.split(";")[0];
          if (response.status !== 200 || media !== type || !response.body) {
            await response.body?.cancel();
            throw Error("unexpected response");
          }
          const chunks = [];
          let size = 0;
          for await (const chunk of response.body) {
            size += chunk.length;
            if (size > budget.maxBodyBytes) throw Error("response size");
            chunks.push(chunk);
          }
          event.bytes = size;
          return Buffer.concat(chunks);
        }
      } finally {
        event.durationMs = Math.round(performance.now() - started);
      }
      await pause(event.retryMs);
    }
    throw Error("request budget");
  }
  async function pages(round) {
    const rows = [];
    const seen = new Set();
    let url = round.first;
    for (let page = 1; page <= budget.maxPagesPerRound; page++) {
      const data = readingPage.parse(JSON.parse(decode(await read(url, "application/json"))));
      if (data.round !== round.round) throw Error("mixed reading rounds");
      for (const { id, raw } of data.items) rows.push({ id, page, raw });
      if (data.next === null) return rows;
      if (seen.has(data.next)) throw Error("non-advancing cursor");
      seen.add(data.next);
      const next = new URL(round.first);
      next.searchParams.set("cursor", data.next);
      url = next.href;
      allowed.add(url);
    }
    throw Error("page budget");
  }
  return { read, pages, attempts };
}

export function stationNames(html, round) {
  const select = load(html);
  const main = select("main[data-round]");
  if (main.length !== 1 || main.attr("data-round") !== String(round)) throw Error("catalog round");
  const cards = main.find("article[data-station], tbody > tr[data-sensor]");
  const names = new Map();
  if (!cards.length || cards.length !== main.find(".state").length) throw Error("catalog structure");
  for (const element of cards) {
    const card = select(element);
    const id = stationId.parse(card.attr("data-station") ?? card.attr("data-sensor"));
    const title = card.children('h2, th[scope="row"]');
    const label = title.text().trim();
    if (title.length !== 1 || !label || names.has(id)) throw Error("station label or identity");
    names.set(id, label);
  }
  return names;
}

export function notices(xml, round) {
  const select = load(xml, { xml: true });
  const channel = select("rss > channel");
  function required(parent, tag) {
    const elements = parent.children(tag);
    const text = elements.text().trim();
    if (elements.length !== 1 || !text) throw Error("bulletin field");
    return text;
  }
  if (channel.length !== 1 || select("rss").attr("xmlns:wk") !== "urn:webkav:station" ||
      required(channel, "wk\\:round") !== String(round)) throw Error("bulletin round");
  const byGuid = new Map();
  for (const member of channel.children("item")) {
    const item = select(member);
    const guid = required(item, "guid");
    const id = stationId.parse(required(item, "wk\\:station"));
    const category = z.enum(["info", "hold"]).parse(required(item, "category"));
    const prior = byGuid.get(guid);
    if (prior && (prior.id !== id || prior.category !== category)) throw Error("bulletin conflict");
    byGuid.set(guid, { id, guid, category });
  }
  return [...byGuid.values()];
}

function amount(text) {
  return Number(text.replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660)));
}

export function combine(round, names, stateInput, readings, messages) {
  const conditions = statePage.parse(stateInput);
  const states = new Map(conditions.items.map(({ id, state }) => [id, state]));
  if (round !== conditions.round || states.size !== names.size || states.size !== conditions.items.length ||
      [...conditions.items, ...readings, ...messages].some(({ id }) => !names.has(id))) throw Error("station coverage");
  const stations = [];
  for (const [id, label] of names) {
    const state = states.get(id);
    const samples = readings.filter((entry) => entry.id === id).map(({ page, raw }) => ({ page, raw }));
    if (!samples.length || new Set(samples.map(({ page }) => page)).size !== samples.length) throw Error("missing or ambiguous observations");
    const values = new Set(samples.filter(({ raw }) => raw !== null).map(({ raw }) => amount(raw)));
    const local = messages.filter((item) => item.id === id);
    let status = "valid";
    if (state === "maintenance") status = "maintenance";
    else if (local.some(({ category }) => category === "hold")) status = "hold";
    else if (values.size > 1) status = "conflict";
    else if (values.size === 0) status = "missing";
    const mm = status === "valid" ? [...values][0] : null;
    stations.push({ id, label, state, samples, notices: local.map(({ guid }) => guid), status, mm });
  }
  const accepted = stations.filter((station) => station.status === "valid");
  return { round, stations, validCount: accepted.length, sumMm: accepted.reduce((sum, station) => sum + station.mm, 0) };
}

export async function solveExam({ run, clock, pause = pauseFor } = {}) {
  const session = await startAssessment({ run, clock });
  try {
    const { manifest } = session;
    const { read, pages, attempts } = scopedReader(manifest, pause);
    const rounds = [];
    for (const source of manifest.rounds) {
      const names = stationNames(decode(await read(source.catalog, "text/html")), source.round);
      const states = JSON.parse(decode(await read(source.states, "application/json")));
      const readings = await pages(source);
      const messages = notices(decode(await read(source.feed, "application/rss+xml")), source.round);
      rounds.push(combine(source.round, names, states, readings, messages));
    }
    const bytes = await read(manifest.pdf.url, "application/pdf");
    if (bytes.length !== manifest.pdf.bytes || digest(bytes) !== manifest.pdf.sha256) throw Error("baseline identity");
    const document = { round: manifest.pdf.round, bytes: bytes.length, sha256: digest(bytes) };
    return { run: manifest.run, report: { version: manifest.version, rounds, document }, attempts };
  } finally {
    await session.close();
  }
}

if (import.meta.main) {
  const { run, report, attempts } = await solveExam();
  console.error(JSON.stringify({ run, attempts }));
  console.log(JSON.stringify(report, null, 2));
}
