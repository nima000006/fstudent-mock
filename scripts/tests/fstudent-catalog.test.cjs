const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const ts = require("typescript");

const sourceRoot = path.resolve(__dirname, "../../src");
const loaded = new Map();

// Load the real TypeScript fixtures with the project's @ alias. No network or browser session.
function loadFixture(file) {
  if (loaded.has(file)) return loaded.get(file).exports;
  const module = { exports: {} };
  loaded.set(file, module);
  const compiled = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const resolve = (id) => {
    if (id.startsWith("@/")) return loadFixture(path.join(sourceRoot, id.slice(2) + ".ts"));
    if (id.startsWith(".")) return loadFixture(path.resolve(path.dirname(file), id + ".ts"));
    throw new Error(`Unexpected fixture import: ${id}`);
  };
  vm.compileFunction(compiled, ["require", "module", "exports"], { filename: file })(
    resolve, module, module.exports
  );
  return module.exports;
}

const { getStudyOptions, getMockCourses, getMockCourseDetail } = loadFixture(
  path.join(sourceRoot, "lib/mock/studyCatalog.ts")
);

const defaults = { branchIds: [], degreeIds: [], fieldId: [], groupId: 0, pageNumber: 0, pageSize: 10, provinceRegionIds: [], semesters: [] };

test("every Study Finder category has a coherent full cascade", () => {
  for (let group = 1; group <= 6; group++) {
    const filter = { group: [group] };
    for (const step of ["degree", "field", "branch", "semester", "country", "province"]) {
      const options = getStudyOptions(step, filter, "en");
      assert.ok(options.length, `Missing ${step} for category ${group}`);
      assert.ok(options.every(({ title }) => Boolean(title)));
      filter[step] = [options[0].id];
    }
    const result = getMockCourses({ ...defaults, groupId: group, degreeIds: filter.degree, fieldId: filter.field,
      branchIds: filter.branch, semesters: filter.semester, countries: filter.country, provinceRegionIds: filter.province });
    assert.equal(result.totalElements, 1);
    const [card] = result.content[0];
    const detail = getMockCourseDetail(card.courseId);
    assert.equal(detail.fieldsTitle, card.filedTitle);
    assert.equal(detail.branchTitle, card.branchTitle);
    assert.equal(detail.semesterTitle, card.semesterTitle);
  }
});

test("international country branch options return a real matching programme and wrong combinations have no matches", () => {
  const abroad = { ...defaults, groupId: 3, degreeIds: ["2"], branchIds: ["5"], countries: ["11"], provinceRegionIds: ["201"] };
  assert.ok(getMockCourses(abroad).content[0].every(({ branchTitle }) => branchTitle === "Istanbul demo campus"));
  assert.equal(getMockCourses({ ...abroad, countries: [12] }).totalElements, 0);
});

test("known programme IDs stay stable and unknown ones fail", () => {
  assert.equal(getMockCourseDetail(1001).fieldsTitle, "Computer Science");
  assert.equal(getMockCourseDetail(1002).fieldsTitle, "Electrical Engineering");
  assert.equal(getMockCourseDetail(1003).fieldsTitle, "Visual Design");
  assert.throws(() => getMockCourseDetail(0), /not found/);
});

test("the results are paginated without repeats and Persian fixtures are localized", () => {
  const first = getMockCourses(defaults);
  const second = getMockCourses({ ...defaults, pageNumber: 1 });
  const firstIds = new Set(first.content[0].map(({ courseId }) => courseId));
  assert.equal(first.content[0].length, defaults.pageSize);
  assert.ok(second.content[0].every(({ courseId }) => !firstIds.has(courseId)));
  assert.match(getStudyOptions("field", { group: [3] }, "fa")[0].title, /علوم/);
});
