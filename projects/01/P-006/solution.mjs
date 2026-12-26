const catalog = [
  { title: '  كاغذ  A4 ', price: '۱۲۵٬۰۰۰ تومان' },
  { title: 'نمونهٔ چاپ', price: '۰' },
  { title: 'خودكار آبي' },
  { title: 'جوهر', price: '   ' },
  { title: 'پوشه', price: '12,34' },
  { title: 'مداد', price: '٤,٥٠٠' },
];

function amount(value) {
  if (value == null || (typeof value === 'string' && !value.trim())) return { code: 'MISSING_PRICE' };
  if (typeof value === 'number') return Number.isSafeInteger(value) && value >= 0 ? { toman: value } : { code: 'INVALID_PRICE' };
  if (typeof value !== 'string') return { code: 'INVALID_PRICE' };
  const text = value.trim().replace(/\s*تومان$/u, '')
    .replace(/[۰-۹٠-٩]/gu, digit => String(digit.charCodeAt(0) & 15)).replaceAll('٬', ',');
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(text)) return { code: 'INVALID_PRICE' };
  const toman = Number(text.replaceAll(',', ''));
  return Number.isSafeInteger(toman) ? { toman } : { code: 'OUT_OF_RANGE' };
}

export function clean(rows) {
  const records = [], errors = [];
  rows.forEach((input, i) => {
    const raw = structuredClone(input);
    const row = i + 1;
    const title = typeof raw?.title === 'string' ? raw.title.normalize('NFC').trim()
      .replace(/\s+/gu, ' ').replaceAll('ك', 'ک').replaceAll('ي', 'ی') : '';
    const { code, toman } = amount(raw?.price);
    if (!title || code) errors.push({ row, raw, code: !title ? 'MISSING_TITLE' : code });
    else records.push({ row, raw, title, toman });
  });
  return { records, errors };
}

export function demo() {
  return { source: 'P-006/solution.mjs#catalog', ...clean(catalog) };
}
