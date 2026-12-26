import { load } from 'cheerio';
import { html } from '../files.mjs';

function grid($, section) {
  const rows = section.children('tr').toArray();
  const cells = rows.map(() => []);
  for (const [r, row] of rows.entries()) {
    let c = 0;
    for (const cell of $(row).children('th,td').toArray()) {
      while (cells[r][c] !== undefined) c++;
      const width = Number($(cell).attr('colspan') ?? 1);
      const height = Number($(cell).attr('rowspan') ?? 1);
      if (![width, height].every(n => Number.isInteger(n) && n > 0) || c + width > 32 || r + height > rows.length) {
        throw new RangeError('span');
      }
      const text = $(cell).text().trim();
      for (let y = r; y < r + height; y++) {
        for (let x = c; x < c + width; x++) {
          if (cells[y][x] !== undefined) throw new RangeError('overlap');
          cells[y][x] = text;
        }
      }
      c += width;
    }
  }
  return cells;
}

const aliases = new Map([['شهر', 'city'], ['شعبه', 'city'], ['محصول', 'product'],
  ['کالا', 'product'], ['تعداد', 'units'], ['مقدار', 'units']]);

export function combine(markup) {
  const $ = load(markup);
  const records = [], errors = [];
  $('table[data-stock]').each((i, node) => {
    const table = i + 1;
    let headers, body;
    try {
      headers = grid($, $(node).children('thead')).at(-1)?.map(key => aliases.get(key));
      body = grid($, $(node).children('tbody'));
    } catch (err) {
      if (!(err instanceof RangeError)) throw err;
      errors.push({ table, code: 'BAD_SPAN' });
      return;
    }
    if (headers?.length !== 3 || headers.includes(undefined) || new Set(headers).size !== 3) {
      errors.push({ table, code: 'BAD_HEADER' });
      return;
    }
    body.forEach((cells, index) => {
      const row = index + 1;
      const { city, product, units } = Object.fromEntries(headers.map((key, j) => [key, cells[j]]));
      if (cells.length !== headers.length || !city || !product || !/^\d+$/.test(units) || !Number.isSafeInteger(Number(units))) {
        errors.push({ table, row, code: 'BAD_ROW' });
      } else records.push({ table, row, city, product, units: Number(units) });
    });
  });
  return { records, errors };
}

export async function demo() {
  return { source: 'P-002/fixture.html', ...combine(await html(import.meta.url)) };
}
