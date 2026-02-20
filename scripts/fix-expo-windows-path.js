const fs = require("fs");
const path = require("path");

const targetFile = path.join(
  __dirname,
  "..",
  "apps",
  "mobile",
  "node_modules",
  "expo",
  "node_modules",
  "@expo",
  "cli",
  "build",
  "src",
  "start",
  "server",
  "metro",
  "withMetroMultiPlatform.js"
);

const isCheckMode = process.argv.includes("--check");

function log(message) {
  console.log(`[expo-windows-path] ${message}`);
}

function fail(message) {
  console.error(`[expo-windows-path] ${message}`);
  process.exit(1);
}

function ensurePatched(source) {
  const requiredMarkers = [
    "function alignWindowsDriveLetter(absolutePath, referencePath)",
    "metroDefaults.moduleSystem = alignWindowsDriveLetter(metroRequirePath, projectRoot);",
    "alignWindowsDriveLetter(require.resolve('expo/virtual/streams.js'), config.projectRoot)",
    "alignWindowsDriveLetter(require.resolve('metro-runtime/package.json'), projectRoot)",
    "alignWindowsDriveLetter(require.resolve('@expo/metro-config/package.json'), projectRoot)",
    "alignWindowsDriveLetter(require.resolve('expo/package.json'), projectRoot)",
    "alignWindowsDriveLetter(require.resolve('@expo/cli/package.json'), projectRoot)",
    "alignWindowsDriveLetter(require.resolve('@expo/cli/package.json'), config.projectRoot)"
  ];

  return requiredMarkers.filter((marker) => !source.includes(marker));
}

function patchSource(source) {
  let updated = source;

  if (!updated.includes("function alignWindowsDriveLetter(absolutePath, referencePath)")) {
    const normalizeBlock = [
      "function normalizeSlashes(p) {",
      "    return p.replace(/\\\\/g, '/');",
      "}"
    ].join("\n");

    const alignBlock = [
      "function normalizeSlashes(p) {",
      "    return p.replace(/\\\\/g, '/');",
      "}",
      "function alignWindowsDriveLetter(absolutePath, referencePath) {",
      "    if (process.platform !== 'win32') {",
      "        return absolutePath;",
      "    }",
      "    if (/^[A-Za-z]:/.test(absolutePath) && /^[A-Za-z]:/.test(referencePath)) {",
      "        return referencePath[0] + absolutePath.slice(1);",
      "    }",
      "    return absolutePath;",
      "}"
    ].join("\n");

    updated = updated.replace(normalizeBlock, alignBlock);
  }

  updated = updated.replace(
    "metroDefaults.moduleSystem = require.resolve('@expo/cli/build/metro-require/require');",
    [
      "const metroRequirePath = require.resolve('@expo/cli/build/metro-require/require');",
      "    metroDefaults.moduleSystem = alignWindowsDriveLetter(metroRequirePath, projectRoot);"
    ].join("\n")
  );

  updated = updated.replace(
    "const canaryModulesPath = _path().default.join(require.resolve('@expo/cli/package.json'), '../static/canary-full/index.js');",
    "const canaryModulesPath = _path().default.join(alignWindowsDriveLetter(require.resolve('@expo/cli/package.json'), config.projectRoot), '../static/canary-full/index.js');"
  );

  let previous;
  do {
    previous = updated;
    updated = updated.replace(
      /alignWindowsDriveLetter\((alignWindowsDriveLetter\(require\.resolve\('expo\/virtual\/streams\.js'\), config\.projectRoot\)), config\.projectRoot\)/g,
      "$1"
    );
  } while (updated !== previous);

  updated = updated.replace(
    /(?<!alignWindowsDriveLetter\()require\.resolve\('expo\/virtual\/streams\.js'\)/,
    "alignWindowsDriveLetter(require.resolve('expo/virtual/streams.js'), config.projectRoot)"
  );

  updated = updated.replace(
    "config.watchFolders.push(_path().default.join(require.resolve('metro-runtime/package.json'), '../..'));",
    "config.watchFolders.push(_path().default.join(alignWindowsDriveLetter(require.resolve('metro-runtime/package.json'), projectRoot), '../..'));"
  );

  updated = updated.replace(
    "_path().default.join(require.resolve('@expo/metro-config/package.json'), '../..'), // For virtual modules",
    "_path().default.join(alignWindowsDriveLetter(require.resolve('@expo/metro-config/package.json'), projectRoot), '../..'), // For virtual modules"
  );

  updated = updated.replace(
    "_path().default.join(require.resolve('expo/package.json'), '..'));",
    "_path().default.join(alignWindowsDriveLetter(require.resolve('expo/package.json'), projectRoot), '..'));"
  );

  updated = updated.replace(
    "config.watchFolders.push(_path().default.join(require.resolve('@expo/cli/package.json'), '..'));",
    "config.watchFolders.push(_path().default.join(alignWindowsDriveLetter(require.resolve('@expo/cli/package.json'), projectRoot), '..'));"
  );

  return updated;
}

if (!fs.existsSync(targetFile)) {
  if (isCheckMode) {
    fail(`file not found: ${targetFile}`);
  }
  log("Expo dependencies not installed, skipping patch.");
  process.exit(0);
}

const source = fs.readFileSync(targetFile, "utf8");

if (isCheckMode) {
  const missing = ensurePatched(source);
  if (missing.length > 0) {
    fail(
      `patch incomplete (${missing.length} missing marker(s)). Run: npm run fix:expo-windows-path`
    );
  }
  log("patch is valid.");
  process.exit(0);
}

const patched = patchSource(source);
const missingAfterPatch = ensurePatched(patched);

if (missingAfterPatch.length > 0) {
  fail(
    `patch not fully applied (${missingAfterPatch.length} missing marker(s)).`
  );
}

if (patched !== source) {
  fs.writeFileSync(targetFile, patched, "utf8");
  log("patch applied.");
} else {
  log("patch already present.");
}
