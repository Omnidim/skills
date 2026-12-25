import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const repo = join(import.meta.dirname, "..");
const url = "https://example.com/v1";

function build() {
  const out = mkdtempSync(join(tmpdir(), "skills-index-"));
  execFileSync("node", ["scripts/build-skills-index.mjs", out, url], { cwd: repo });
  return { out, index: JSON.parse(readFileSync(join(out, "index.json"), "utf8")) };
}

const { out, index } = build();

test("lists every skill folder", () => {
  assert.deepEqual(index.skills.map((skill) => skill.name), readdirSync(join(repo, "skills")).sort());
});

for (const skill of index.skills) {
  test(`${skill.name} downloads as the file its checksum names, with SKILL.md on top`, () => {
    const file = join(out, `${skill.name}.zip`);
    assert.equal(skill.url, `${url}/${skill.name}.zip`);
    assert.equal(skill.digest, `sha256:${createHash("sha256").update(readFileSync(file)).digest("hex")}`);
    assert.equal(
      execFileSync("unzip", ["-p", file, "SKILL.md"], { encoding: "utf8" }),
      readFileSync(join(repo, "skills", skill.name, "SKILL.md"), "utf8"),
    );
  });
}

test("a second build of the same commit gives the same checksums", () => {
  execFileSync("touch", [join(repo, "skills", index.skills[0].name, "SKILL.md")]);
  assert.deepEqual(build().index, index);
});
