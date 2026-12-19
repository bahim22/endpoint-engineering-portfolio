import test from "node:test";
import assert from "node:assert/strict";
import { validateProjectMarkdown } from "../scripts/validate-content.mjs";

const validProject = `---
title: Windows Package Engineering
summary: A synthetic project demonstrating controlled application delivery and detection.
status: planned
priority: core
tracks: [Windows, ConfigMgr]
technologies: [SCCM, PowerShell]
updated: 2026-12-18
---

## Scope

This project is planned and uses fabricated lab data.
`;

test("accepts a complete project content record", () => {
  assert.deepEqual(validateProjectMarkdown(validProject), []);
});

test("rejects unsupported project status", () => {
  const invalid = validProject.replace("status: planned", "status: production");
  assert.ok(validateProjectMarkdown(invalid).some((error) => error.includes("unsupported status")));
});

test("rejects missing evidence metadata and empty body", () => {
  const invalid = validProject
    .replace("priority: core\n", "")
    .replace("tracks: [Windows, ConfigMgr]", "tracks: []")
    .replace("\n## Scope\n\nThis project is planned and uses fabricated lab data.\n", "\n");
  const errors = validateProjectMarkdown(invalid);
  assert.ok(errors.some((error) => error.includes("priority is required")));
  assert.ok(errors.some((error) => error.includes("tracks must be a non-empty")));
  assert.ok(errors.some((error) => error.includes("project body is required")));
});
