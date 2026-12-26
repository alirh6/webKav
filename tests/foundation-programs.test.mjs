import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { describe, expect, test } from "vitest";

const lessons = JSON.parse(await readFile("content/lessons/js.json", "utf8"));
const example = (id) => lessons.find((lesson) => lesson.id === id);
const receipt = example("L-js-values");
const flow = example("L-js-control-flow");
const functions = example("L-js-functions");

function output(...programs) {
  const input = programs.map((code) => "{\n" + code + "\n}").join("\n");
  const run = spawnSync(process.execPath, ["--permission", "--input-type=module", "-"], {
    input, encoding: "utf8", timeout: 12000, windowsHide: true, maxBuffer: 8192, env: {},
  });
  expect(run.status, run.error?.message ?? run.stderr).toBe(0);
  return run.stdout.trim().split(/\r?\n/);
}

describe("Worked programs at the start of JavaScript", () => {
  test("the explanatory key covers changed inputs as well as the first run", { timeout: 16000 }, () => {
    expect(receipt.solutionNotes).toContain("1e308");
    expect(flow.solutionNotes).toContain("پایان فهرست");
    expect(flow.solutionNotes).toContain("شمارهٔ ۴");
  });

  test("a function returns a value without logging; a log by itself returns no answer", { timeout: 16000 }, () => {
    const code = functions.sections[0].code;
    expect(output(code, code.replace("return pages * rate;", "console.log(pages * rate);"))).toEqual(["31", "15", "16", "NaN"]);
  });

  test("early returns distinguish non-text, blank, zero and a rounded numeric input", { timeout: 16000 }, () => {
    const code = functions.sections[1].code;
    expect(output(code + "\nconsole.log(readSeats(null), readSeats(' '), readSeats('2.0'), readSeats('1e2'), readSeats('1.0000000000000001'));"))
      .toEqual(["0 12", "null null", "null null 2 100 1"]);
  });

  test("each independent grade book protects its own state after a rejected score", { timeout: 16000 }, () => {
    const code = functions.solution + "\nconsole.log(first(0), first('3'), second(20), first(-1), first(2.5));" +
      "\nconsole.log(makeBook(-1), makeBook('0'), makeBook(Infinity));";
    expect(output(code)).toEqual(["10 null 13 4", "13 null 24 null 15.5", "null null null"]);
    expect(functions.solutionNotes).toContain("add");
    expect(functions.sections.every((part) => part.checkpoint)).toBe(true);
  });

  test("the admission check stops an empty room without making zero an error", { timeout: 16000 }, () => {
    const room = functions.sections.at(-1);
    expect(room.run).toBe(true);
    const repaired = room.code.replace("    let free = capacity;\n", "")
      .replace("  return function take()", "  let free = capacity;\n  return function take()");
    expect(output(room.code, repaired)).toEqual(["1 1 1 2", "1 1 2 1", "null", "1 0 null 2", "1 0 2 null", "null"]);
  });

  const orders = [
    [" 3 ", "12", "36"], ["   ", "12", "تعداد یا بها نامعتبر است"],
    ["2", "1e308", "تعداد یا بها نامعتبر است"], ["2", "0", "0"],
    ["9007199254740992", "0", "تعداد یا بها نامعتبر است"], ["1", " ", "تعداد یا بها نامعتبر است"],
  ];
  test("keeps each raw order intact and rejects invalid quantities, prices and totals", { timeout: 16000 }, () => {
    const programs = orders.map(([quantity, price]) => receipt.solution
      .replace("' 3 '", JSON.stringify(quantity)).replace("'12'", JSON.stringify(price)) + "\nconsole.log(JSON.stringify(raw));");
    expect(output(...programs)).toEqual(orders.flatMap(([quantity, price, expected]) => [
      "005 " + expected, "true true", JSON.stringify({ code: "005", qty: quantity, unit: price, discount: null }),
    ]));
  });

  const queues = [
    [5, null, "5 2 1 نشانه"], [0, null, "0 0 0 سقف"], [2, null, "2 1 1 سقف"],
    [6, null, "5 2 1 نشانه"], [5, [], "0 0 0 پایان فهرست"], [0, [], "0 0 0 پایان فهرست"],
    [2, ["skip", "?"], "2 0 1 پایان فهرست"], [1, ["END"], "1 0 0 نشانه"],
    ["5", null, null], [-1, null, null], [1.5, null, null],
  ];
  test("both loops agree on empty lists, ties, invalid inputs and the exact stopping point", { timeout: 16000 }, () => {
    const programs = queues.map(([cap, rows]) => {
      const code = flow.solution.replace("const cap = 5;", "const cap = " + JSON.stringify(cap) + ";");
      return rows ? code.replace(/^const rows = .*;$/m, "const rows = " + JSON.stringify(rows) + ";") : code;
    });
    expect(output(...programs)).toEqual(queues.flatMap(([, , expected]) => expected ? [expected, expected] : ["سقف نامعتبر"]));
  });
});
