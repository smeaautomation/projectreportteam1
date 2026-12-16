(function attachProjectDuplication(global) {
  "use strict";

  function generatedId(prefix) {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function nextCopyName(sourceName, existingNames) {
    const baseName = String(sourceName || "Project").trim() || "Project";
    const names = new Set((existingNames || []).map((name) => String(name)));
    const firstCopy = `${baseName} (Salinan)`;
    if (!names.has(firstCopy)) return firstCopy;
    let copyNumber = 2;
    while (names.has(`${baseName} (Salinan ${copyNumber})`)) copyNumber += 1;
    return `${baseName} (Salinan ${copyNumber})`;
  }

  function duplicateProjectSnapshot(source, options = {}) {
    if (!source || typeof source !== "object" || Array.isArray(source)) {
      throw new TypeError("Project source must be an object.");
    }
    const copy = structuredClone(source);
    const providedTaskIds = Array.isArray(options.taskIds) ? options.taskIds : [];
    copy.id = options.projectId || generatedId("project-copy");
    copy.name = nextCopyName(source.name, options.existingNames);
    copy.tasks = (Array.isArray(copy.tasks) ? copy.tasks : []).map((task, index) => ({
      ...task,
      key: providedTaskIds[index] || generatedId("activity-copy"),
    }));
    return copy;
  }

  global.ProjectDuplication = { duplicateProjectSnapshot };
})(globalThis);
