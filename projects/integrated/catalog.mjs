import { once } from "node:events";
import { createServer } from "node:http";
import { load } from "cheerio";
import { z } from "zod";

const routes = ["/first", "/last"];
const byteLimit = 16 * 1024;
const offer = z.strictObject({
  seller: z.enum(["shop", "coop"]),
  sku: z.enum(["tea", "dates"]),
  raw: z.string().max(22).regex(/^(?:[1-9][0-9]*|[1-9][0-9]{0,2}(?:,[0-9]{3})+)$/),
  unit: z.enum(["IRR", "TOMAN"]),
  rials: z.int().positive(),
  page: z.union([z.literal(1), z.literal(2)]),
});
const revisionNumber = z.int().positive();
const required = new Set(["shop/tea", "coop/tea", "shop/dates"]);

export function catalog(revision) {
  if (![1, 2].includes(revision)) throw Error("unknown fixture");
  const tea = revision === 1 ? "125,000" : "119,000";
  const coop = revision === 1 ? "12000" : "12300";
  return [
    { body: `<!doctype html><html lang="fa"><body>
      <aside>ارسال: <span class="price">9000</span></aside>
      <main id="catalog" data-version="${revision}" data-page="1">
        <article data-seller="shop" data-sku="tea"><h2>چای</h2>
          <span class="price" data-unit="IRR">${tea}</span></article>
        <article data-seller="coop" data-sku="tea"><h2>چای</h2>
          <span class="price" data-unit="TOMAN">${coop}</span></article>
        <a rel="next" href="/last">بعد</a>
      </main></body></html>` },
    { body: `<!doctype html><html lang="fa"><body>
      <main id="catalog" data-version="${revision}" data-page="2">
        <article data-seller="shop" data-sku="dates"><h2>خرما</h2>
          <span class="price" data-unit="IRR">78,000</span></article>
      </main></body></html>` },
  ];
}

function toRials(raw, unit) {
  return Number(raw.replaceAll(",", "")) * (unit === "TOMAN" ? 10 : 1);
}

export function parsePage(html, page) {
  const select = load(html);
  const root = select("main#catalog");
  if (root.length !== 1 || root.attr("data-page") !== String(page)) throw Error("page identity");
  const version = root.attr("data-version");
  if (!/^[1-9][0-9]*$/.test(version ?? "")) throw Error("revision");
  const revision = revisionNumber.parse(Number(version));
  const links = root.find('[rel~="next"]');
  if (page === 1 ? links.length !== 1 || !links.is("a") || links.attr("href") !== routes[1] : links.length !== 0)
    throw Error("continuation");
  const cards = root.children("article");
  if (!cards.length || cards.length !== root.find("article").length) throw Error("card layout");
  const rows = cards.toArray().map((element) => {
    const card = select(element);
    const price = card.children("span.price");
    if (price.length !== 1 || card.find(".price").length !== 1 || price.children().length) throw Error("price count");
    const raw = price.text().trim();
    const unit = price.attr("data-unit");
    const parsed = offer.safeParse({
      seller: card.attr("data-seller"), sku: card.attr("data-sku"), page,
      raw, unit, rials: toRials(raw, unit),
    });
    if (!parsed.success) throw Error("invalid offer");
    return parsed.data;
  });
  return { revision, rows };
}

export function validateSnapshot(input) {
  const { revision, rows } = z.strictObject({ revision: revisionNumber, rows: z.array(offer) }).parse(input);
  const remaining = new Set(required);
  for (const row of rows) {
    if (!remaining.delete(row.seller + "/" + row.sku)) throw Error("coverage: unexpected or duplicate key");
    if (row.rials !== toRials(row.raw, row.unit)) throw Error("inconsistent amount");
  }
  if (remaining.size) throw Error("coverage: missing key");
  return { revision, rows };
}

async function receive(url) {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(5000) });
  if (response.status !== 200 || response.headers.get("content-type") !== "text/html; charset=utf-8") {
    await response.body?.cancel();
    throw Error(response.status !== 200 ? "HTTP " + response.status : "media type");
  }
  const chunks = [];
  let used = 0;
  for await (const chunk of response.body) {
    used += chunk.byteLength;
    if (used > byteLimit) throw Error("body budget");
    chunks.push(chunk);
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks));
}

export async function collect(pages) {
  const server = createServer((request, response) => {
    const page = pages[routes.indexOf(request.url)];
    if (request.method !== "GET" || !page) return response.writeHead(404).end();
    response.writeHead(page.status ?? 200, {
      "Content-Type": page.type ?? "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
      "Connection": "close",
    });
    response.end(page.body);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  try {
    const origin = "http://127.0.0.1:" + server.address().port;
    const first = parsePage(await receive(origin + routes[0]), 1);
    const last = parsePage(await receive(origin + routes[1]), 2);
    if (first.revision !== last.revision) throw Error("mixed revisions");
    return validateSnapshot({ revision: first.revision, rows: [...first.rows, ...last.rows] });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}
