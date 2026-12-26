import { fork } from "node:child_process";
import { once } from "node:events";
import { publish } from "./storage.mjs";

const stopped = 74;
const points = ["first-row", "head", "committed"];

export async function interruptPublication(file, snapshot, point) {
  if (!points.includes(point)) throw Error("unrecognized stop point");
  const child = fork(new URL("./interrupt.mjs", import.meta.url), [], {
    windowsHide: true, execArgv: [], timeout: 15000,
  });
  const finished = once(child, "exit");
  child.send({ file, snapshot, point });
  const [code, signal] = await finished;
  if (code !== stopped || signal) throw Error("writer did not stop at " + point + ": " + (signal ?? code));
}

if (import.meta.main && process.send) {
  process.once("message", ({ file, snapshot, point }) => {
    publish(file, snapshot, (stage) => {
      if (stage === point) process.exit(stopped);
    });
    process.exitCode = 1;
  });
}
