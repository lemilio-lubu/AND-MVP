import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./prepare-production-env.mjs", import.meta.url));
const keys = [
  "ZOHO_BIGIN_CLIENT_ID",
  "ZOHO_BIGIN_CLIENT_SECRET",
  "ZOHO_BIGIN_REFRESH_TOKEN",
];

function withEnvironment(base, current, check) {
  const directory = mkdtempSync(join(process.cwd(), ".and-env-test-"));
  const basePath = join(directory, "base.env");
  const currentPath = join(directory, "current.env");
  writeFileSync(basePath, base);
  writeFileSync(currentPath, current);
  try {
    check({
      run: () => spawnSync(process.execPath, [script, basePath, currentPath], { encoding: "utf8" }),
      read: () => readFileSync(currentPath, "utf8"),
    });
  } finally {
    assert.ok(resolve(directory).startsWith(resolve(process.cwd()) + sep));
    rmSync(directory, { recursive: true, force: true });
  }
}

test("preserves existing Zoho credentials when the deployment base omits them", () => {
  const current = keys.map((key) => `${key}=private-${key}`).join("\n") + "\nOLD_SETTING=remove-me\n";
  withEnvironment("PUBLIC_SETTING=new-value\n", current, ({ run, read }) => {
    const result = run();
    assert.equal(result.status, 0, result.stderr);
    const prepared = read();
    assert.match(prepared, /^PUBLIC_SETTING=new-value$/m);
    assert.doesNotMatch(prepared, /OLD_SETTING/);
    for (const key of keys) assert.match(prepared, new RegExp(`^${key}=private-${key}$`, "m"));
    assert.doesNotMatch(result.stdout + result.stderr, /private-/);
  });
});

test("prefers a nonempty credential intentionally supplied by the deployment base", () => {
  const current = keys.map((key) => `${key}=old`).join("\n") + "\n";
  withEnvironment("ZOHO_BIGIN_CLIENT_ID=rotated\n", current, ({ run, read }) => {
    assert.equal(run().status, 0);
    assert.equal(read().match(/^ZOHO_BIGIN_CLIENT_ID=/gm)?.length, 1);
    assert.match(read(), /^ZOHO_BIGIN_CLIENT_ID=rotated$/m);
  });
});

test("rejects missing credentials without changing the current environment", () => {
  const current = "ZOHO_BIGIN_CLIENT_ID=existing\n";
  withEnvironment("PUBLIC_SETTING=new-value\n", current, ({ run, read }) => {
    const result = run();
    assert.notEqual(result.status, 0);
    assert.equal(read(), current);
    assert.doesNotMatch(result.stdout + result.stderr, /existing/);
  });
});
