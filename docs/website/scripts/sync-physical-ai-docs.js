#!/usr/bin/env node
// Generate the Physical AI documentation tree under docs/user-guide/physical-ai
// from the source repositories, as symlinks.
//
// The three sub-trees are maintained upstream:
//   physical-ai-studio/application/docs  -> physical-ai/studio
//   physical-ai-studio/library/docs      -> physical-ai/training
//   physicalai/docs + physicalai/plugins -> physical-ai/runtime
//
// The generated paths are listed in docs/user-guide/physical-ai/.gitignore, so
// run this script after cloning (and after upstream docs change) to refresh
// them. Override the source locations with PHYSICALAI_DIR and STUDIO_DIR.

const fs = require("node:fs");
const path = require("node:path");

const PHYSICALAI_DIR =
  process.env.PHYSICALAI_DIR ||
  path.resolve(__dirname, "..", "..", "..", "..", "physicalai");
const STUDIO_DIR =
  process.env.STUDIO_DIR ||
  path.resolve(__dirname, "..", "..", "..", "..", "physical-ai-studio");

const TARGET_ROOT = path.resolve(
  __dirname,
  "..",
  "..",
  "user-guide",
  "physical-ai",
);

// Files kept when mirroring a plugin directory. Sources, tests, build config and
// the changelog stay in the upstream repository.
const PLUGIN_DOC_ENTRIES = ["README.md", "TROUBLESHOOTING.md"];
const PLUGIN_KINDS = ["robots", "cameras"];

let linkCount = 0;

function log(message) {
  console.log(`[sync-physical-ai-docs] ${message}`);
}

function exists(target) {
  try {
    fs.lstatSync(target);
    return true;
  } catch {
    return false;
  }
}

// Remove whatever currently sits at `target` without following symlinks, so a
// stale link can never delete content in the source repository.
function removePath(target) {
  let stats;
  try {
    stats = fs.lstatSync(target);
  } catch {
    return;
  }
  if (stats.isSymbolicLink() || stats.isFile()) {
    fs.unlinkSync(target);
  } else {
    fs.rmSync(target, { recursive: true, force: true });
  }
}

function symlink(source, target, { optional = false } = {}) {
  if (!exists(source)) {
    if (optional) return false;
    throw new Error(`Missing source: ${source}`);
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  removePath(target);
  fs.symlinkSync(source, target, "dir");
  linkCount += 1;
  return true;
}

function linkPluginKind(kind) {
  const sourceKindDir = path.join(PHYSICALAI_DIR, "plugins", kind);
  const targetKindDir = path.join(TARGET_ROOT, "runtime", kind);
  if (!exists(sourceKindDir)) {
    log(`Skipping plugins/${kind}: ${sourceKindDir} does not exist`);
    return;
  }

  fs.mkdirSync(targetKindDir, { recursive: true });
  symlink(
    path.join(sourceKindDir, "README.md"),
    path.join(targetKindDir, "README.md"),
    { optional: true },
  );

  for (const entry of fs.readdirSync(sourceKindDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const pluginDir = path.join(sourceKindDir, entry.name);
    const targetPluginDir = path.join(targetKindDir, entry.name);

    const linked = PLUGIN_DOC_ENTRIES.filter((name) =>
      symlink(path.join(pluginDir, name), path.join(targetPluginDir, name), {
        optional: true,
      }),
    );
    const docsDir = path.join(pluginDir, "docs");
    if (exists(docsDir)) {
      for (const doc of fs.readdirSync(docsDir, { withFileTypes: true })) {
        if (!doc.isFile()) continue;
        if (
          symlink(path.join(docsDir, doc.name), path.join(targetPluginDir, doc.name), {
            optional: true,
          })
        ) {
          linked.push(doc.name);
        }
      }
    }
    if (linked.length === 0) {
      removePath(targetPluginDir);
      log(`Skipping plugins/${kind}/${entry.name}: no docs to publish`);
    }
  }
}

function buildRuntime() {
  const runtimeDir = path.join(TARGET_ROOT, "runtime");
  const sourceDocs = path.join(PHYSICALAI_DIR, "docs");
  if (!exists(sourceDocs)) {
    throw new Error(`Missing source: ${sourceDocs}`);
  }

  fs.mkdirSync(runtimeDir, { recursive: true });
  for (const entry of fs.readdirSync(sourceDocs)) {
    symlink(path.join(sourceDocs, entry), path.join(runtimeDir, entry));
  }
  for (const kind of PLUGIN_KINDS) linkPluginKind(kind);
}

function main() {
  if (!exists(TARGET_ROOT)) {
    throw new Error(`Missing target root: ${TARGET_ROOT}`);
  }

  for (const name of ["studio", "training", "runtime"]) {
    removePath(path.join(TARGET_ROOT, name));
  }

  symlink(
    path.join(STUDIO_DIR, "application", "docs"),
    path.join(TARGET_ROOT, "studio"),
  );
  symlink(
    path.join(STUDIO_DIR, "library", "docs"),
    path.join(TARGET_ROOT, "training"),
  );
  buildRuntime();

  log(`Created ${linkCount} symlinks under ${TARGET_ROOT}`);
}

try {
  main();
} catch (error) {
  console.error(`[sync-physical-ai-docs] ${error.message}`);
  process.exit(1);
}
