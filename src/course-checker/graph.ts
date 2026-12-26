import type { Concept, ConceptRelation, Lesson } from "./model.js";

export interface PrerequisiteGraph {
  edges: Map<string, Set<string>>;
  nodes: Set<string>;
}
export interface GraphCycle { path: string[] }

function graphFor(ids: string[]): PrerequisiteGraph {
  const nodes = new Set(ids);
  return { nodes, edges: new Map([...nodes].map((id) => [id, new Set<string>()])) };
}

export function buildHardPrerequisiteGraph(concepts: Concept[], relations: ConceptRelation[]): PrerequisiteGraph {
  const graph = graphFor(concepts.map((concept) => concept.id));
  for (const concept of concepts) {
    for (const prerequisite of concept.prerequisites) graph.edges.get(prerequisite)?.add(concept.id);
  }
  for (const relation of relations) {
    if (relation.type === "hard-prerequisite" && graph.nodes.has(relation.to)) graph.edges.get(relation.from)?.add(relation.to);
  }
  return graph;
}

export function buildLessonPrerequisiteGraph(lessons: Lesson[]): PrerequisiteGraph {
  const graph = graphFor(lessons.map((lesson) => lesson.id));
  for (const lesson of lessons) {
    for (const prerequisite of lesson.prerequisiteLessonIds) graph.edges.get(prerequisite)?.add(lesson.id);
  }
  return graph;
}

// Iterative DFS avoids overflowing the JS call stack on a large untrusted graph.
// Sorted traversal makes the cycle witnesses independent of map insertion order.
export function findCycles(graph: PrerequisiteGraph): GraphCycle[] {
  const cycles: GraphCycle[] = [];
  const state = new Map<string, "visiting" | "visited">();
  for (const root of [...graph.nodes].sort()) {
    if (state.has(root)) continue;
    const stack = [{ node: root, next: 0, children: [...(graph.edges.get(root) ?? [])].filter((id) => graph.nodes.has(id)).sort() }];
    const positions = new Map<string, number>([[root, 0]]);
    state.set(root, "visiting");
    while (stack.length > 0) {
      const frame = stack[stack.length - 1];
      if (!frame) break;
      const child = frame.children[frame.next++];
      if (child === undefined) {
        state.set(frame.node, "visited");
        positions.delete(frame.node);
        stack.pop();
      } else if (state.get(child) === "visiting") {
        const position = positions.get(child);
        if (position !== undefined) cycles.push({ path: [...stack.slice(position).map((item) => item.node), child] });
      } else if (!state.has(child)) {
        positions.set(child, stack.length);
        state.set(child, "visiting");
        stack.push({ node: child, next: 0, children: [...(graph.edges.get(child) ?? [])].filter((id) => graph.nodes.has(id)).sort() });
      }
    }
  }
  return cycles;
}
