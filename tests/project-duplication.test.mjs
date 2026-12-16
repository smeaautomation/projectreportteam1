import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

async function loadProjectDuplication() {
  let source = "";
  try {
    source = await readFile(new URL("../dist/project-duplication.js", import.meta.url), "utf8");
  } catch {
    // The first TDD run intentionally reaches this branch before the feature exists.
  }
  const context = vm.createContext({ structuredClone });
  if (source) vm.runInContext(source, context, { filename: "project-duplication.js" });
  return context.ProjectDuplication;
}

test("duplicates a project as an independent copy with fresh project and activity IDs", async () => {
  const duplication = await loadProjectDuplication();
  assert.equal(typeof duplication?.duplicateProjectSnapshot, "function");

  const source = {
    id: "project-asli",
    name: "Web Flow Rekanan",
    owner: "Dita",
    category: "Web Automation",
    urgency: "Very High",
    start: "2026-09-22",
    end: "2026-12-10",
    source: "Input dashboard",
    tasks: [
      { key: "task-plan", name: "Plan", short: "Plan", status: "done", startedAt: "2026-09-22", dueAt: "2026-09-30", completedAt: "2026-09-29" },
      { key: "task-build", name: "Build", short: "Build", status: "active", startedAt: "2026-10-01", dueAt: "2026-11-15", completedAt: "" },
    ],
  };

  const copy = duplication.duplicateProjectSnapshot(source, {
    projectId: "project-copy-1",
    taskIds: ["task-copy-1", "task-copy-2"],
    existingNames: ["Web Flow Rekanan"],
  });

  assert.equal(copy.id, "project-copy-1");
  assert.equal(copy.name, "Web Flow Rekanan (Salinan)");
  assert.deepEqual(copy.tasks.map((task) => task.key), ["task-copy-1", "task-copy-2"]);
  assert.deepEqual(
    { ...copy, id: source.id, name: source.name, tasks: copy.tasks.map((task, index) => ({ ...task, key: source.tasks[index].key })) },
    source,
  );
  assert.notEqual(copy, source);
  assert.notEqual(copy.tasks, source.tasks);

  copy.tasks[0].name = "Diubah pada salinan";
  assert.equal(source.tasks[0].name, "Plan");
});

test("numbers repeated project copy names without changing the source name", async () => {
  const duplication = await loadProjectDuplication();
  assert.equal(typeof duplication?.duplicateProjectSnapshot, "function");

  const source = { id: "project-asli", name: "Web Flow Rekanan", tasks: [] };
  const copy = duplication.duplicateProjectSnapshot(source, {
    projectId: "project-copy-2",
    taskIds: [],
    existingNames: ["Web Flow Rekanan", "Web Flow Rekanan (Salinan)", "Web Flow Rekanan (Salinan 2)"],
  });

  assert.equal(copy.name, "Web Flow Rekanan (Salinan 3)");
  assert.equal(source.name, "Web Flow Rekanan");
});
