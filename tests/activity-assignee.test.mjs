import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

async function loadActivityAssignment() {
  let source = "";
  try {
    source = await readFile(new URL("../dist/activity-assignment.js", import.meta.url), "utf8");
  } catch {
    // The initial red run intentionally has no production helper yet.
  }
  const context = vm.createContext({ structuredClone });
  if (source) vm.runInContext(source, context, { filename: "activity-assignment.js" });
  return context.ActivityAssignment;
}

test("fills a missing activity assignee from the project PIC without mutating the source", async () => {
  const assignment = await loadActivityAssignment();
  assert.equal(typeof assignment?.normalizeTaskAssignee, "function");

  const source = { key: "review", name: "Review", status: "active" };
  const normalized = assignment.normalizeTaskAssignee(source, "Dita");

  assert.equal(normalized.assignee, "Dita");
  assert.equal(source.assignee, undefined);
  assert.notEqual(normalized, source);
});

test("keeps an explicit activity assignee and trims surrounding spaces", async () => {
  const assignment = await loadActivityAssignment();
  assert.equal(typeof assignment?.normalizeTaskAssignee, "function");

  const normalized = assignment.normalizeTaskAssignee({ name: "UAT", assignee: "  Restu Aji  " }, "Dita");

  assert.equal(normalized.assignee, "Restu Aji");
});

test("maps Dita and Restu to fixed choices and other names to Custom", async () => {
  const assignment = await loadActivityAssignment();
  assert.equal(typeof assignment?.assigneeEditorState, "function");

  assert.deepEqual(
    { ...assignment.assigneeEditorState("Dita", "Restu") },
    { choice: "Dita", customValue: "" },
  );
  assert.deepEqual(
    { ...assignment.assigneeEditorState("Restu", "Dita") },
    { choice: "Restu", customValue: "" },
  );
  assert.deepEqual(
    { ...assignment.assigneeEditorState("Sari Wulandari", "Dita") },
    { choice: "custom", customValue: "Sari Wulandari" },
  );
});

test("resolves fixed and Custom assignee choices to the stored name", async () => {
  const assignment = await loadActivityAssignment();
  assert.equal(typeof assignment?.resolveAssignee, "function");

  assert.equal(assignment.resolveAssignee("Dita", "Nama diabaikan"), "Dita");
  assert.equal(assignment.resolveAssignee("Restu", "Nama diabaikan"), "Restu");
  assert.equal(assignment.resolveAssignee("custom", "  Sari Wulandari  "), "Sari Wulandari");
});
