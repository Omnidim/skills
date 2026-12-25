import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const repo = join(import.meta.dirname, "..");
const url = "https://example.com/v1";

const out = mkdtempSync(join(tmpdir(), "skills-index-"));
execFileSync("node", ["scripts/build-skills-index.mjs", out, url], { cwd: repo });
const index = JSON.parse(readFileSync(join(out, "index.json"), "utf8"));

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

for (const skill of index.skills) {
  test(`${skill.name} carries every file of its folder`, () => {
    const packed = execFileSync("unzip", ["-Z1", join(out, `${skill.name}.zip`)], { encoding: "utf8" });
    const tracked = execFileSync("git", ["ls-files", "."], {
      cwd: join(repo, "skills", skill.name),
      encoding: "utf8",
    });
    assert.deepEqual(packed.split("\n").sort(), tracked.split("\n").sort());
  });

  test(`${skill.name} has a fixed file date, so a second build gives the same checksum`, () => {
    const listing = execFileSync("unzip", ["-Z", "-T", join(out, `${skill.name}.zip`)], {
      encoding: "utf8",
      env: { ...process.env, TZ: "UTC" },
    });
    const dates = listing.match(/\b\d{8}\.\d{6}\b/g);
    assert.deepEqual([...new Set(dates)], ["20000101.000000"]);
  });
}
