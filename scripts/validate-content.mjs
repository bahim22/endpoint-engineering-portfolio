import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const VALID_STATUS = new Set(["planned", "design-only", "simulated", "live-lab"]);
const VALID_PRIORITY = new Set(["core", "complementary", "stretch"]);

export function validateProjectMarkdown(markdown, fileName = "project.md") {
  const errors = [];
  if (!markdown.startsWith("---\n")) return [`${fileName}: missing YAML frontmatter opener`];
  const end = markdown.indexOf("\n---", 4);
  if (end === -1) return [`${fileName}: missing YAML frontmatter closer`];

  const frontmatter = markdown.slice(4, end);
  const body = markdown.slice(end + 4).trim();
  const field = (name) => {
    const match = frontmatter.match(new RegExp(`^${name}:\\s*(.+)$`, "m"));
    return match?.[1]?.trim().replace(/^['"]|['"]$/g, "") ?? "";
  };

  for (const name of ["title", "summary", "status", "priority", "updated"]) {
    if (!field(name)) errors.push(`${fileName}: ${name} is required`);
  }
  if (field("status") && !VALID_STATUS.has(field("status"))) {
    errors.push(`${fileName}: unsupported status '${field("status")}'`);
  }
  if (field("priority") && !VALID_PRIORITY.has(field("priority"))) {
    errors.push(`${fileName}: unsupported priority '${field("priority")}'`);
  }
  if (!/^tracks:\s*\[[^\]]+\]/m.test(frontmatter)) {
    errors.push(`${fileName}: tracks must be a non-empty inline array`);
  }
  if (!/^technologies:\s*\[[^\]]+\]/m.test(frontmatter)) {
    errors.push(`${fileName}: technologies must be a non-empty inline array`);
  }
  if (!body) errors.push(`${fileName}: project body is required`);
  return errors;
}

export async function validateProjectDirectory(directory) {
  const entries = (await readdir(directory, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"));
  if (entries.length === 0) return ["No project markdown files were found."];
  const results = await Promise.all(entries.map(async (entry) => {
    const filePath = join(directory, entry.name);
    return validateProjectMarkdown(await readFile(filePath, "utf8"), entry.name);
  }));
  return results.flat();
}

if (process.argv[1] && new URL(import.meta.url).pathname === process.argv[1]) {
  const directory = process.argv[2] ?? "src/content/projects";
  const errors = await validateProjectDirectory(directory);
  if (errors.length > 0) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("Project content validation passed.");
  }
}
