import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import manifest from "../src/app/manifest.ts";

test("public store-support and offline routes exist", () => {
  for (const route of ["privacy", "support", "about", "offline"]) assert.ok(existsSync(join(process.cwd(), "src", "app", route, "page.tsx")));
});

test("install manifest contains complete icon purposes", () => {
  const value = manifest();
  assert.equal(value.display, "standalone");
  assert.equal(value.scope, "/");
  assert.ok(value.icons?.some((icon) => icon.sizes === "512x512" && icon.purpose === "maskable"));
  for (const icon of value.icons ?? []) assert.ok(existsSync(join(process.cwd(), "public", icon.src.replace(/^\//, ""))));
});

test("production install support includes a service worker", () => {
  assert.ok(existsSync(join(process.cwd(), "public", "sw.js")));
  assert.ok(existsSync(join(process.cwd(), "src", "components", "service-worker-register.tsx")));
});

test("store icon and release-owner documents exist", () => {
  for (const file of ["public/icons/icon-1024.png", "docs/store-submission-package.md", "docs/native-bootstrap-decision.md", "store/release-checklist.md"]) assert.ok(existsSync(join(process.cwd(), file)));
});
