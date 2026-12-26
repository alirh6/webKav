import { load } from 'cheerio';
import { html } from '../files.mjs';

export function extract(markup) {
  const $ = load(markup);
  const records = [], errors = [];
  const cards = $('#books > article');
  if (!cards.length) errors.push({ code: 'NO_CARDS' });
  cards.each((i, element) => {
    const card = $(element);
    const isbn = card.attr('data-isbn');
    const heading = card.find('h2');
    const price = card.find('data.price');
    const title = heading.text().replace(/\s+/gu, ' ').trim();
    const raw = price.attr('value');
    const fields = [];
    if (!/^\d{13}$/.test(isbn)) fields.push('isbn');
    if (heading.length !== 1 || !title) fields.push('title');
    if (price.length !== 1 || !/^\d+$/.test(raw) || !Number.isSafeInteger(Number(raw))) fields.push('pence');
    const cardNumber = i + 1;
    if (fields.length) errors.push({ cardNumber, fields });
    else records.push({ cardNumber, isbn, title, pence: Number(raw) });
  });
  return { records, errors };
}

export async function demo() {
  return { source: 'P-001/fixture.html', ...extract(await html(import.meta.url)) };
}
