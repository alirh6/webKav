import { z } from "zod";

const assignment = z.strictObject({
  lessonId: z.string().regex(/^L-[a-z0-9-]+$/),
  task: z.string().trim().min(55),
  check: z.string().trim().min(38),
});
const project = z.strictObject({
  id: z.string().regex(/^P-(?:\d{3}|[A-E])$/),
  applications: z.array(assignment).min(1),
});

export function projectApplications(records, plans) {
  const result = new Map();
  const tasks = new Set();
  const checks = new Set();
  const rows = z.array(project).length(plans.length).parse(records);
  for (const [index, { id, applications }] of rows.entries()) {
    const [plannedId, , , base, , , extensions = []] = plans[index];
    const keys = [...base, ...extensions];
    if (id !== plannedId || result.has(id) || applications.length !== keys.length)
      throw Error(`Missing or unexpected project applications: ${id}`);
    for (const [position, item] of applications.entries()) {
      if (item.lessonId !== "L-" + keys[position] || tasks.has(item.task) || checks.has(item.check))
        throw Error(`Unmatched or repeated application: ${id} / ${item.lessonId}`);
      tasks.add(item.task);
      checks.add(item.check);
    }
    result.set(id, applications);
  }
  return result;
}
