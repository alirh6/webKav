import { load } from 'cheerio';

const pdfTitle = 'Water Report';
const printedHeading = 'Station readings';

function makePdf() {
  const stream = [
    'BT /F1 12 Tf 36 96 Td (South 9) Tj ET',
    'BT /F1 14 Tf 36 168 Td (' + printedHeading + ') Tj ET',
    'BT /F1 12 Tf 36 132 Td (North 12) Tj ET',
    '',
  ].join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 288 216] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Length ' + Buffer.byteLength(stream) + ' >>\nstream\n' + stream + 'endstream',
    '<< /Title (' + pdfTitle + ') >>',
  ];
  let body = '%PDF-1.4\n';
  const offsets = ['0000000000 65535 f '];
  for (const [index, object] of objects.entries()) {
    offsets.push(String(Buffer.byteLength(body)).padStart(10, '0') + ' 00000 n ');
    body += (index + 1) + ' 0 obj\n' + object + '\nendobj\n';
  }
  const start = Buffer.byteLength(body);
  body += 'xref\n0 ' + offsets.length + '\n' + offsets.join('\n') + '\n';
  body += 'trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R /Info 6 0 R >>\n';
  return Buffer.from(body + 'startxref\n' + start + '\n%%EOF\n');
}

const pdf = makePdf();
const wordml = Buffer.from([
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<w:wordDocument xmlns:w="http://schemas.microsoft.com/office/word/2003/wordml" xmlns:o="urn:schemas-microsoft-com:office:office">',
  '<o:DocumentProperties><o:Title>Station log</o:Title></o:DocumentProperties>',
  '<w:body><w:p><w:r><w:t>Field</w:t></w:r><w:r><w:t xml:space="preserve"> notes</w:t></w:r></w:p>',
  '<w:p><w:r><w:t>North 12</w:t></w:r></w:p></w:body></w:wordDocument>',
].join(''));

export const knownPdf = () => Buffer.from(pdf);
export const knownWord = () => Buffer.from(wordml);

export function compareTitles(title, heading) {
  if (!title?.trim()) return 'metadata-unavailable';
  if (!heading?.trim()) return 'heading-unavailable';
  return title.trim() === heading.trim() ? 'match' : 'review';
}

export function describeSample(bytes) {
  if (bytes.equals(pdf)) return {
    type: 'pdf', title: pdfTitle, titleSource: 'fixture-manifest',
    heading: null, headingSource: null, comparison: 'not-extracted',
  };
  if (!bytes.equals(wordml)) return undefined;
  const document = load(bytes.toString('utf8'), { xml: true });
  const root = document('w\\:wordDocument');
  const titles = root.children('o\\:DocumentProperties').children('o\\:Title');
  const paragraphs = root.children('w\\:body').children('w\\:p');
  if (titles.length !== 1 || !paragraphs.length) throw Error('Unexpected document profile');
  const title = titles.text();
  const heading = paragraphs.first().children('w\\:r').children('w\\:t').text();
  return {
    type: 'wordml', title, titleSource: 'o:DocumentProperties/o:Title',
    heading, headingSource: 'w:body/w:p[1]/w:r/w:t', comparison: compareTitles(title, heading),
  };
}
