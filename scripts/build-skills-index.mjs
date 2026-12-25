import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [outArg, downloadUrl] = process.argv.slice(2);
if (!outArg || !downloadUrl) {
  console.error("usage: node scripts/build-skills-index.mjs <out folder> <download url>");
  process.exit(1);
}

const out = resolve(outArg);
const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const skillsFolder = join(repo, "skills");

function frontmatter(skill) {
  const text = readFileSync(join(skillsFolder, skill, "SKILL.md"), "utf8");
  const block = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? "";
  const name = block.match(/^name: (.+)$/m)?.[1];
  const description = JSON.parse(block.match(/^description: (".*")$/m)?.[1] ?? "null");
  if (name !== skill || !description) {
    throw new Error(`skills/${skill}/SKILL.md needs its folder name as name, and a quoted description`);
  }
  return { name, description };
}

function archive(skill) {
  const zip = execFileSync(
    "git",
    ["archive", "--format=zip", "--mtime=2000-01-01T00:00:00Z", `HEAD:skills/${skill}`],
    { cwd: repo, env: { ...process.env, TZ: "UTC" }, maxBuffer: 64 * 1024 * 1024 },
  );
  writeFileSync(join(out, `${skill}.zip`), zip);
  return createHash("sha256").update(zip).digest("hex");
}

mkdirSync(out, { recursive: true });
const skills = readdirSync(skillsFolder, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()
  .map((skill) => ({
    ...frontmatter(skill),
    type: "archive",
    url: `${downloadUrl}/${skill}.zip`,
    digest: `sha256:${archive(skill)}`,
  }));

const index = { $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json", skills };
writeFileSync(join(out, "index.json"), `${JSON.stringify(index, null, 2)}\n`);
console.log(`${skills.length} skills in ${out}`);
