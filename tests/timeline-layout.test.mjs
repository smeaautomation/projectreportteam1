import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const styles = await readFile(new URL("../dist/styles.css", import.meta.url), "utf8");

test("centers completed timeline checks inside their markers", () => {
  assert.match(
    styles,
    /\.timeline-panel \.timeline-node\.done i:after\{[^}]*top:50%;left:50%;[^}]*transform:translate\(-50%,-50%\);[^}]*place-items:center;/,
  );
});

test("reserves deadline space without pushing the detail arrow over its date", () => {
  assert.match(
    styles,
    /\.timeline-panel \.project-timeline\{grid-template-columns:minmax\(90px,\.23fr\) minmax\(0,1fr\) minmax\(124px,\.3fr\);/,
  );
  assert.match(
    styles,
    /\.timeline-panel \.project-deadline\{width:100%;min-width:0;justify-self:stretch;justify-content:center;/,
  );
});
