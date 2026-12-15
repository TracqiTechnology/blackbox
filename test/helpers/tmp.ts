import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/** Per-test tmp dir; call the returned cleanup in afterEach. */
export function tmpDir(prefix = "blackbox-test"): { dir: string; cleanup: () => void } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `${prefix}-`));
  return {
    dir,
    cleanup: () => fs.rmSync(dir, { recursive: true, force: true }),
  };
}

/**
 * Like `tmpDir`, but never under /tmp or /private/. `discoverRepos` drops
 * cwds there as scratch junk, and `os.tmpdir()` is /tmp on Linux (macOS uses
 * /var/folders/...), so a repo made with `tmpDir` is never discovered on
 * Linux. Use this for tests that need discovery to see their repos.
 */
export function tmpDirOutsideScratch(prefix = "blackbox-test"): {
  dir: string;
  cleanup: () => void;
} {
  const base = os.tmpdir();
  const scratch = base.startsWith("/tmp") || base.startsWith("/private/");
  const dir = fs.mkdtempSync(path.join(scratch ? "/var/tmp" : base, `${prefix}-`));
  return {
    dir,
    cleanup: () => fs.rmSync(dir, { recursive: true, force: true }),
  };
}
