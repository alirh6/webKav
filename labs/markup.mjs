// Small inert tree builder for this course's markup only. No scripts, resource loads or HTML5 layout.
const voidElements = new Set(['br', 'hr', 'img', 'input', 'meta', 'link']);
const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = value => value.replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, key) => entities[key]);

export function parse(input) {
  const diagnostics = [];
  let html = input;
  if (typeof input !== 'string') {
    try { html = new TextDecoder('utf-8', { fatal: true }).decode(input); }
    catch {
      diagnostics.push({ issue: 'invalid-utf8' });
      html = new TextDecoder().decode(input);
    }
  }
  const root = { tag: '#document', attrs: {}, children: [], diagnostics };
  const stack = [root];
  const tokens = /<!--[\s\S]*?-->|<\/?[\w-]+(?:[^>"']|"[^"]*"|'[^']*')*>|[^<]+|</g;
  for (const match of html.matchAll(tokens)) {
    const [token] = match;
    const parent = stack.at(-1);
    if (token.startsWith('<!--')) continue;
    if (!token.startsWith('<') || token === '<') {
      parent.children.push(decode(token));
      continue;
    }
    const [prefix, slash, name] = /^<(\/?)([\w-]+)/.exec(token);
    const tag = name.toLowerCase();
    if (slash) {
      const index = stack.findLastIndex(node => node.tag === tag);
      if (index < 1) diagnostics.push({ issue: 'unexpected-close', tag });
      else {
        while (stack.length > index + 1) diagnostics.push({ issue: 'unclosed', tag: stack.pop().tag });
        stack.pop();
      }
      continue;
    }
    const attrs = Object.create(null);
    const attributes = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
    for (const [, key, double, single, bare] of token.slice(prefix.length, -1).matchAll(attributes)) {
      if (bare !== undefined) diagnostics.push({ issue: 'unquoted', key });
      attrs[key.toLowerCase()] = decode(double ?? single ?? bare ?? '');
    }
    const before = html.slice(0, match.index);
    const location = { line: before.split('\n').length, column: match.index - before.lastIndexOf('\n') };
    const node = { tag, attrs, location, children: [] };
    parent.children.push(node);
    if (!voidElements.has(tag) && !token.endsWith('/>')) stack.push(node);
  }
  while (stack.length > 1) diagnostics.push({ issue: 'unclosed', tag: stack.pop().tag });
  return root;
}

export function children(node, tag) {
  return node.children.filter(child => typeof child !== 'string' && (!tag || child.tag === tag));
}
export function all(node, tag) {
  return children(node).flatMap(child => [...(child.tag === tag ? [child] : []), ...all(child, tag)]);
}
export function one(node, tag, attrs = {}) {
  const matches = all(node, tag).filter(child => Object.entries(attrs).every(([k, v]) => child.attrs[k] === v));
  if (matches.length !== 1) throw new Error(`انتظار یک ${tag}، تعداد: ${matches.length}`);
  return matches[0];
}
export function text(node, skip = '') {
  function collect(child) {
    if (typeof child === 'string') return child;
    return child.tag === skip ? '' : child.children.map(collect).join('');
  }
  return collect(node).replace(/\s+/gu, ' ').trim();
}
