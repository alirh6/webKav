import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { checkDocumentLinks } from "../scripts/check-document-links.mjs";

const roots = [];
async function fixture(files) {
  const root = await mkdtemp(resolve(tmpdir(), "wse-links-"));
  roots.push(root);
  for (const [name, content] of Object.entries(files)) {
    const path = resolve(root, name);
    await mkdir(resolve(path, ".."), { recursive: true });
    await writeFile(path, content);
  }
  return root;
}
afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
});

describe("offline document links", () => {
  it("resolves local, encoded space, reference, explicit and repeated heading anchors", async () => {
    const root = await fixture({
      "README.md": '[entry](<docs/a b.md#repeat-1>)\n[one][guide]\n[guide]: docs/a%20b.md#explicit\n',
      "docs/a b.md": '# Repeat\n# Repeat\n<a id="explicit"></a>\n[back](/README.md)',
    });
    const result = await checkDocumentLinks(root);
    expect(result.ok).toBe(true);
    expect(result.checkedLinks).toBe(3);
  });
  it("ignores array access inside inline code but keeps surrounding real links", async () => {
    const root = await fixture({
      "README.md": '`rows[1][field]` [`rows[0]`](lesson.md) ``a[0][1]``\n`[not](code.md)` [still][missing]',
      "lesson.md": '# Lesson',
    });
    const result = await checkDocumentLinks(root);
    expect(result.checkedLinks).toBe(1);
    expect(result.issues).toEqual([{ code: "UNKNOWN_REFERENCE_LINK", source: "README.md", line: 2 }]);
  });
  it("reports missing files and fragments in stable order", async () => {
    const root = await fixture({ "README.md": '[bad](missing.md)\n[anchor](#absent)\n[unknown][undef]' });
    const result = await checkDocumentLinks(root);
    expect(result.ok).toBe(false);
    expect(result.issues.map((item) => item.code)).toEqual([
      "MISSING_LINK_TARGET", "MISSING_ANCHOR", "UNKNOWN_REFERENCE_LINK",
    ]);
    expect(await checkDocumentLinks(root)).toEqual(result);
  });
  it("skips fenced sample links, external URLs and dependency files", async () => {
    const root = await fixture({
      "README.md": '```md\n[example](missing.md)\n```\n[remote](https://example.invalid/)\n[mail](mailto:test@example.invalid)',
      "node_modules/readme.md": '[missing](bad.md)',
    });
    const result = await checkDocumentLinks(root);
    expect(result.ok).toBe(true);
    expect(result.markdownFiles).toBe(1);
    expect(result.checkedLinks).toBe(0);
  });
  it("handles invalid percent encoding as a reported input error", async () => {
    const root = await fixture({ "README.md": '[bad](bad%xx.md)' });
    expect((await checkDocumentLinks(root)).issues[0].code).toBe("INVALID_LINK_ENCODING");
  });
});
