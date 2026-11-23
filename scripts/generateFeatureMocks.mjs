/**
 * Generates typed mock data files for fstudent from API/feature types.
 * Output: <feature>/helper/mock/<name>MockData.ts
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");

const SKIP_NAME = [
  /Props$/,
  /Options$/,
  /Request$/,
  /FormType$/,
  /Form$/,
  /FilterModal/,
  /FilterProps/,
];

const INCLUDE_NAME = [
  /Response$/,
  /Result$/,
  /Model$/,
  /Data$/,
  /Type$/,
  /Dto$/,
  /Info$/,
  /User$/,
  /Course/,
  /Branch/,
  /RequestResponse$/,
];

function shouldScanFile(file) {
  const base = path.basename(file);
  const rel = file.replace(/\\/g, "/");
  if (!file.endsWith(".ts") || file.endsWith(".d.ts")) return false;
  if (rel.includes("/_components/core/") && !rel.includes("/_api/")) return false;
  if (rel.includes("/app/_components/types/")) return false;
  if (/\.types?\.ts$/.test(base)) return true;
  if (rel.includes("/_api/") || rel.includes("/_types/") || rel.includes("/types/")) return true;
  if (rel.includes("/src/types/")) return true;
  return false;
}

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === ".next") continue;
      walk(full, acc);
    } else if (entry.isFile() && shouldScanFile(full)) {
      acc.push(full);
    }
  }
  return acc;
}

function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/.*$/gm, "$1");
}

function findMatchingBrace(src, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i];
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function extractExportedShapes(src) {
  const clean = stripComments(src);
  const types = [];
  // object types / interfaces
  const re = /export\s+(?:type|interface)\s+([A-Za-z0-9_]+)\s*(?:=\s*)?/g;
  let m;
  while ((m = re.exec(clean))) {
    const name = m[1];
    let i = m.index + m[0].length;
    while (i < clean.length && /\s/.test(clean[i])) i++;

    // alias to another type: export type X = IdTitle;
    if (clean[i] !== "{") {
      const aliasMatch = clean.slice(i).match(/^([A-Za-z0-9_]+)(\[\])?\s*;/);
      if (aliasMatch) {
        types.push({ name, kind: "alias", alias: aliasMatch[1], isArray: Boolean(aliasMatch[2]), body: null });
      }
      continue;
    }
    const end = findMatchingBrace(clean, i);
    if (end < 0) continue;
    types.push({ name, kind: "object", body: clean.slice(i + 1, end), alias: null, isArray: false });
    re.lastIndex = end + 1;
  }
  return types;
}

function shouldGenerate(name) {
  if (SKIP_NAME.some((r) => r.test(name))) {
    if (/Response$|Result$|Model$/.test(name)) return true;
    return false;
  }
  if (INCLUDE_NAME.some((r) => r.test(name))) return true;
  if (/^(Get|Post|Put|Patch|Delete|Send|All|User|Login|Sign)/.test(name)) return true;
  return false;
}

function splitProps(body) {
  const props = [];
  let i = 0;
  let buf = "";
  let depth = 0;
  let angle = 0;
  while (i < body.length) {
    const ch = body[i];
    if (ch === "{") depth++;
    else if (ch === "}") depth--;
    else if (ch === "<") angle++;
    else if (ch === ">") angle = Math.max(0, angle - 1);
    else if ((ch === ";" || ch === ",") && depth === 0 && angle === 0) {
      // interfaces often use ; — object types too; trailing commas in type members rare
      const line = buf.trim();
      if (line) props.push(line);
      buf = "";
      i++;
      continue;
    }
    buf += ch;
    i++;
  }
  const last = buf.trim();
  if (last) props.push(last);
  return props;
}

function parseProp(line) {
  const m = line.match(/^["']?([A-Za-z0-9_-]+)["']?\s*(\?)?\s*:\s*([\s\S]+)$/);
  if (!m) return null;
  return { key: m[1].includes("-") ? `"${m[1]}"` : m[1], type: m[3].trim().replace(/;$/, "") };
}

function mockPrimitive(key, typeExpr, typeMap, depth) {
  const t = typeExpr.trim();
  const rawKey = key.replace(/"/g, "");

  if (t === "string" || (t.includes("|") && /['"]/.test(t) && !t.includes("{"))) {
    if (/email/i.test(rawKey)) return '"user@example.com"';
    if (/phone|mobile|tel/i.test(rawKey)) return '"09121234567"';
    if (/date|At$|Time|created|updated|birth/i.test(rawKey)) return '"2026-05-02T10:20:27.741127"';
    if (/uuid/i.test(rawKey)) return '"30acd599-f0fd-4d67-9593-aab003100e2e"';
    if (/token/i.test(rawKey)) return '"mock-token"';
    if (/url|href|link/i.test(rawKey)) return '"https://example.com"';
    if (/logo|image|img/i.test(rawKey)) return '"https://example.com/image.png"';
    if (/email/i.test(rawKey)) return '"user@example.com"';
    if (/title|name|label|description|address|msg/i.test(rawKey)) return `"نمونه ${rawKey}"`;
    if (/code/i.test(rawKey)) return '"IR"';
    return `"${rawKey}-mock"`;
  }
  if (t === "number" || t === "bigint") {
    if (/page/i.test(rawKey)) return "0";
    if (/size|total|count|amount|score|students|timer/i.test(rawKey)) return "10";
    if (/lat/i.test(rawKey)) return "35.6892";
    if (/lon/i.test(rawKey)) return "51.3890";
    return "1";
  }
  if (t === "boolean") return "true";
  if (t === "null") return "null";
  if (t === "undefined" || t === "any" || t === "unknown" || t === "void" || t === "never") return "null";
  if (t === "AbortSignal") return "undefined as unknown as AbortSignal";

  if (t.endsWith("[]")) {
    const inner = t.slice(0, -2).trim();
    return `[${mockPrimitive(rawKey, inner, typeMap, depth + 1)}]`;
  }
  const arrMatch = t.match(/^Array<([\s\S]+)>$/);
  if (arrMatch) return `[${mockPrimitive(rawKey, arrMatch[1].trim(), typeMap, depth + 1)}]`;

  // tuple-like [Type[]] seen in branches — treat as array of arrays
  if (t.startsWith("[") && t.endsWith("]")) {
    const inner = t.slice(1, -1).trim();
    return `[${mockPrimitive(rawKey, inner, typeMap, depth + 1)}]`;
  }

  if (t.includes("|") && !t.includes("{")) {
    const parts = t
      .split("|")
      .map((p) => p.trim())
      .filter((p) => p && p !== "null" && p !== "undefined");
    if (parts.length) return mockPrimitive(rawKey, parts[0], typeMap, depth);
    return "null";
  }

  if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(t) && typeMap[t]) {
    if (depth > 4) return "null";
    const ref = typeMap[t];
    if (ref.kind === "alias") {
      return mockPrimitive(rawKey, ref.alias + (ref.isArray ? "[]" : ""), typeMap, depth + 1);
    }
    return buildObjectLiteral(ref.body, typeMap, depth + 1);
  }

  if (t.startsWith("{")) {
    const end = findMatchingBrace(t, 0);
    if (end > 0) return buildObjectLiteral(t.slice(1, end), typeMap, depth + 1);
  }

  if (/IdTitle|Option/.test(t)) return `{ id: 1, title: "نمونه" }`;
  return "null";
}

function buildObjectLiteral(body, typeMap, depth = 0) {
  if (depth > 5) return "{}";
  const props = splitProps(body).map(parseProp).filter(Boolean);
  if (!props.length) return "{}";
  const lines = props.map(({ key, type }) => `  ${key}: ${mockPrimitive(key, type, typeMap, depth)},`);
  return `{\n${lines.join("\n")}\n}`;
}

function toMockConstName(typeName) {
  const snake = typeName
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1_$2")
    .toUpperCase();
  return `${snake}_MOCK`;
}

function featureMockDir(typesFile) {
  const parts = typesFile.replace(/\\/g, "/").split("/");
  // Prefer parent of _api or types folder
  const apiIdx = parts.lastIndexOf("_api");
  const typesIdx = parts.lastIndexOf("types");
  const undTypesIdx = parts.lastIndexOf("_types");
  let featureDir;
  if (apiIdx >= 0) featureDir = parts.slice(0, apiIdx).join(path.sep);
  else if (undTypesIdx >= 0) featureDir = parts.slice(0, undTypesIdx).join(path.sep);
  else if (typesIdx >= 0 && parts[typesIdx - 1] !== "src") {
    // .../Feature/types/x.ts OR src/types/...
    if (parts[typesIdx - 1] === "src" || (parts.includes("src") && parts[parts.indexOf("src") + 1] === "types")) {
      featureDir = path.dirname(typesFile);
    } else {
      featureDir = parts.slice(0, typesIdx).join(path.sep);
    }
  } else {
    featureDir = path.dirname(typesFile);
  }

  const helpers = path.join(featureDir, "helpers");
  const helper = path.join(featureDir, "helper");
  const base = fs.existsSync(helpers) ? helpers : helper;
  return path.join(base, "mock");
}

function typesImportPath(typesFile, mockFile) {
  let rel = path.relative(path.dirname(mockFile), typesFile).replace(/\\/g, "/");
  if (!rel.startsWith(".")) rel = `./${rel}`;
  return rel.replace(/\.ts$/, "");
}

function fileBaseName(typesFile) {
  return path
    .basename(typesFile, ".ts")
    .replace(/\.types?$/, "")
    .replace(/^@/, "");
}

function resolveAliasBody(shape, typeMap, seen = new Set()) {
  if (shape.kind === "object") return shape.body;
  if (shape.kind === "alias") {
    if (seen.has(shape.name)) return null;
    seen.add(shape.name);
    const target = typeMap[shape.alias];
    if (!target) return null;
    return resolveAliasBody(target, typeMap, seen);
  }
  return null;
}

function generateFile(typesFile, targets, typeMap) {
  const mockDir = featureMockDir(typesFile);
  fs.mkdirSync(mockDir, { recursive: true });
  const base = fileBaseName(typesFile);
  const mockFile = path.join(mockDir, `${base}MockData.ts`);
  const importPath = typesImportPath(typesFile, mockFile);

  const usable = [];
  for (const t of targets) {
    if (t.kind === "object") {
      usable.push({ name: t.name, body: t.body, isArrayAlias: false });
    } else if (t.kind === "alias") {
      const body = resolveAliasBody(t, typeMap);
      if (body) usable.push({ name: t.name, body, isArrayAlias: t.isArray });
      else if (t.alias === "IdTitle") {
        usable.push({ name: t.name, body: "id: number;\ntitle: string;", isArrayAlias: t.isArray });
      }
    }
  }
  if (!usable.length) return null;

  const typeNames = usable.map((t) => t.name);
  const imports = `import type {\n${typeNames.map((n) => `  ${n},`).join("\n")}\n} from "${importPath}";\n`;

  const blocks = usable.map(({ name, body, isArrayAlias }) => {
    const constName = toMockConstName(name);
    const literal = buildObjectLiteral(body, typeMap, 0);
    if (isArrayAlias) {
      return `export const ${constName}: ${name} = [\n${literal},\n];\n`;
    }
    return `export const ${constName}: ${name} = ${literal};\n`;
  });

  // list helpers for Result/Model that are commonly arrays in UI
  const extras = [];
  for (const { name, body } of usable) {
    if (/Result$|Model$|Response$/.test(name) && !/Request/.test(name)) {
      const listName = toMockConstName(name).replace(/_MOCK$/, "_LIST_MOCK");
      const lit = buildObjectLiteral(body, typeMap, 0);
      extras.push(`export const ${listName}: ${name}[] = [\n${lit},\n${lit},\n];\n`);
    }
  }

  const header = `/** Auto-generated mock data from API/feature types. Adjust values as needed for local UI work. */\n`;
  const content = `${header}\n${imports}\n${blocks.join("\n")}${extras.length ? "\n" + extras.join("\n") : ""}`;
  fs.writeFileSync(mockFile, content, "utf8");
  return mockFile;
}

function main() {
  const files = walk(SRC);
  let written = 0;
  let typesCount = 0;

  for (const file of files) {
    const src = fs.readFileSync(file, "utf8");
    const exported = extractExportedShapes(src);
    if (!exported.length) continue;

    // also capture non-exported IdTitle helpers in same file
    const clean = stripComments(src);
    const localRe = /(?:export\s+)?type\s+(IdTitle)\s*=\s*\{/g;
    let lm;
    while ((lm = localRe.exec(clean))) {
      const i = lm.index + lm[0].length - 1;
      const end = findMatchingBrace(clean, i);
      if (end > 0 && !exported.find((e) => e.name === "IdTitle")) {
        exported.push({ name: "IdTitle", kind: "object", body: clean.slice(i + 1, end), alias: null, isArray: false });
      }
    }

    const typeMap = Object.fromEntries(exported.map((t) => [t.name, t]));
    const targets = exported.filter((t) => shouldGenerate(t.name));
    if (!targets.length) continue;
    typesCount += targets.length;
    const out = generateFile(file, targets, typeMap);
    if (out) written++;
  }

  // Menu mock
  const menuDir = path.join(SRC, "lib", "UI", "NavigationLinks", "helper", "mock");
  fs.mkdirSync(menuDir, { recursive: true });
  const menuFile = path.join(menuDir, "menuMockData.ts");
  fs.writeFileSync(
    menuFile,
    `/** Mock navigation menu items (same shape as menuItems / NavigationMenuItem). */
import type { NavigationMenuItem } from "@/types/navigation-menu-item";

export const MENU_ITEM_MOCK: NavigationMenuItem = {
  title: "Home",
  href: "/",
};

export const MENU_ITEMS_MOCK: NavigationMenuItem[] = [
  { title: "Home", href: "/" },
  { title: "study_finder", href: "/study-finder" },
  { title: "branches", href: "/branches" },
  { title: "about_us", href: "/about" },
];
`,
    "utf8",
  );

  console.log(JSON.stringify({ writtenFiles: written, typesCount, menu: path.relative(ROOT, menuFile) }, null, 2));
  console.log(`TOTAL_MOCK_FILES=${written + 1}`);
}

main();
