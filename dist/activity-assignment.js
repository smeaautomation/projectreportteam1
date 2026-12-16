(function attachActivityAssignment(global) {
  "use strict";

  function normalizedName(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function normalizeTaskAssignee(task, projectOwner) {
    const explicitAssignee = normalizedName(task?.assignee);
    const fallbackAssignee = normalizedName(projectOwner) || "Belum ditentukan";
    return { ...task, assignee: explicitAssignee || fallbackAssignee };
  }

  function assigneeEditorState(value, projectOwner) {
    const assignee = normalizedName(value) || normalizedName(projectOwner) || "Belum ditentukan";
    if (assignee === "Dita" || assignee === "Restu") return { choice: assignee, customValue: "" };
    return { choice: "custom", customValue: assignee };
  }

  function resolveAssignee(choice, customValue) {
    if (choice === "Dita" || choice === "Restu") return choice;
    return normalizedName(customValue);
  }

  global.ActivityAssignment = { normalizeTaskAssignee, assigneeEditorState, resolveAssignee };
})(globalThis);
