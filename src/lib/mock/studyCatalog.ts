import { getLocaleFromCookies } from "@/lib/getLocaleFromCookies";
import { MOCK_BRANCH_IMAGES, MOCK_FLAG_IMAGES } from "./mockAssets";
import type {
  AllCoursesByCourseAdvanceFilterRequestModel,
  AllCoursesByCourseAdvanceFilterRequestResult,
  CourseDetailResult,
  CoursesByCourseAdvanceFilterType,
} from "@/app/[locale]/study-finder/_api/studyFinder.types";

type Label = readonly [string, string];
export const mockLabel = ([en, fa]: Label, locale = getLocaleFromCookies()) => locale === "fa" ? fa : en;

const degrees: Record<number, Label> = {
  1: ["Associate", "کاردانی"], 2: ["Bachelor’s", "کارشناسی"],
  3: ["Master’s", "کارشناسی ارشد"], 4: ["Doctorate", "دکتری"],
};
const groups: Record<number, Label> = {
  1: ["Medical Sciences", "علوم پزشکی"], 2: ["Engineering", "فنی و مهندسی"],
  3: ["Information Technology", "فناوری اطلاعات"], 4: ["Arts", "هنر"],
  5: ["Humanities", "علوم انسانی"], 6: ["Basic Sciences", "علوم پایه"],
};
const fields: Record<number, [number, Label, Label]> = {
  1: [1, ["Public Health", "بهداشت عمومی"], ["Health Informatics", "انفورماتیک سلامت"]],
  2: [2, ["Civil Engineering", "مهندسی عمران"], ["Electrical Engineering", "مهندسی برق"]],
  3: [3, ["Computer Science", "علوم کامپیوتر"], ["Software Engineering", "مهندسی نرم‌افزار"]],
  4: [4, ["Visual Design", "طراحی بصری"], ["Digital Media", "رسانه دیجیتال"]],
  5: [5, ["International Studies", "مطالعات بین‌الملل"], ["Business Administration", "مدیریت بازرگانی"]],
  6: [6, ["Applied Mathematics", "ریاضیات کاربردی"], ["Physics", "فیزیک"]],
};
const terms: Record<number, Label> = {
  1: ["Fall intake", "ورودی پاییز"], 2: ["Spring intake", "ورودی بهار"], 3: ["Summer intake", "ورودی تابستان"],
};
export const mockCampus = [
  { id: 1, province: 101, region: 10, title: ["Tehran demo campus", "پردیس نمونه تهران"], city: ["Tehran", "تهران"], lat: 35.6892, lon: 51.389, flag: "IR", image: 0 },
  { id: 2, province: 102, region: 10, title: ["Isfahan demo campus", "پردیس نمونه اصفهان"], city: ["Isfahan", "اصفهان"], lat: 32.6539, lon: 51.666, flag: "IR", image: 2 },
  { id: 3, province: 103, region: 10, title: ["Shiraz demo campus", "پردیس نمونه شیراز"], city: ["Shiraz", "شیراز"], lat: 29.5918, lon: 52.5837, flag: "IR", image: 1 },
  { id: 4, province: 104, region: 10, title: ["Mashhad demo campus", "پردیس نمونه مشهد"], city: ["Mashhad", "مشهد"], lat: 36.2605, lon: 59.6168, flag: "IR", image: 3 },
  { id: 5, province: 201, region: 11, title: ["Istanbul demo campus", "پردیس نمونه استانبول"], city: ["Istanbul", "استانبول"], lat: 41.0082, lon: 28.9784, flag: "TR", image: 2 },
  { id: 6, province: 301, region: 12, title: ["Dubai demo campus", "پردیس نمونه دبی"], city: ["Dubai", "دبی"], lat: 25.2048, lon: 55.2708, flag: "AE", image: 2 },
] as const;
const regions: Record<number, Label> = { 10: ["Iran", "ایران"], 11: ["Türkiye", "ترکیه"], 12: ["United Arab Emirates", "امارات متحده عربی"] };
const provinceLabels = Object.fromEntries(mockCampus.map((c) => [c.province, c.city])) as Record<number, Label>;
const branchLabels = Object.fromEntries(mockCampus.map((c) => [c.id, c.title])) as Record<number, Label>;

export const studyIds = ["group", "degree", "field", "branch", "semester", "country", "province"] as const;
type StudyDimension = typeof studyIds[number];
export type StudyFilter = Partial<Record<StudyDimension, readonly (number | string)[]>>;
const fieldLabels: Record<number, Label> = {};
for (const [, [number, first, second]] of Object.entries(fields)) {
  fieldLabels[number * 100 + 1] = first;
  fieldLabels[number * 100 + 2] = second;
}
const studyLabels = {group: groups, degree: degrees, field: fieldLabels, branch: branchLabels, semester: terms, country: regions, province: provinceLabels};
const rows = Object.values(fields).flatMap(([group]) =>
  [2, 3].flatMap((degree) =>
    [group * 100 + 1, group * 100 + 2].flatMap((field) =>
      mockCampus.flatMap((campus) =>
        [1, 2, 3].map((semester) => ({
          id: group === 3 && degree === 2 && field === 301 && campus.id === 1 && semester === 1 ? 1001
            : group === 2 && degree === 2 && field === 202 && campus.id === 2 && semester === 1 ? 1002
            : group === 4 && degree === 3 && field === 401 && campus.id === 3 && semester === 2 ? 1003
            : group * 10000 + degree * 1000 + (field % 100) * 100 + campus.id * 10 + semester,
          group, degree, field, branch: campus.id, semester, country: campus.region, province: campus.province, campus,
        })),
      ),
    ),
  ),
);
const matches = (filter: StudyFilter) => rows.filter((row) =>
  studyIds.every((key) => !filter[key]?.length || filter[key]!.some((id) => Number(id) === row[key])),
);
export const getStudyOptions = (key: StudyDimension, filter: StudyFilter, locale?: string) =>
  Array.from(new Set(matches(filter).map((row) => row[key]))).map((id) => ({
    id, title: mockLabel(studyLabels[key][id], locale),
  }));

const START = "2024-01-01T00:00:00";
const END = "2030-12-30T23:59:59";

function toCourseCard(row: (typeof rows)[number]): CoursesByCourseAdvanceFilterType {
  const title = (key: StudyDimension) => mockLabel(studyLabels[key][row[key]]);
  return {
    courseId: row.id, branchMainImage: MOCK_BRANCH_IMAGES[row.campus.image],
    branchTitle: title("branch"), filedTitle: title("field"), degreeTitle: title("degree"),
    applicationStartDate: START, applicationEndDate: END, duration: row.degree === 2 ? 4 : 2,
    tuitionFee: 4000 + row.degree * 400, applicationFee: 40, currency: "USD",
    countryRegionTitle: title("country"), provinceRegionTitle: title("province"),
    provinceLatitude: row.campus.lat, provinceLongitude: row.campus.lon,
    countryLogo: MOCK_FLAG_IMAGES[row.campus.flag], semesterTitle: title("semester"),
  };
}

export function getMockCourses(model: AllCoursesByCourseAdvanceFilterRequestModel): AllCoursesByCourseAdvanceFilterRequestResult {
  const selection = matches({
    group: model.groupId ? [model.groupId] : undefined, degree: model.degreeIds, field: model.fieldId,
    branch: model.branchIds, semester: model.semesters, country: model.countries, province: model.provinceRegionIds,
  });
  const pageSize = Math.max(1, model.pageSize || 10);
  const pageNumber = Math.max(0, model.pageNumber || 0);
  const list = selection.slice(pageNumber * pageSize, (pageNumber + 1) * pageSize).map(toCourseCard);
  const totalPages = Math.ceil(selection.length / pageSize);
  return { content: [list], pageNumber, pageSize, size: list.length, first: pageNumber === 0, last: pageNumber + 1 >= totalPages, totalElements: selection.length, totalPages };
}

export function getMockCourseDetail(id: number): CourseDetailResult {
  const row = rows.find((item) => item.id === id);
  if (!row) throw new Error("Demo program not found");
  const card = toCourseCard(row);
  return {
    id: row.id, branchTitle: card.branchTitle, degreeTitle: card.degreeTitle,
    semesterTitle: card.semesterTitle, fieldsTitle: card.filedTitle, groupTitle: mockLabel(groups[row.group]),
    fieldDescription: mockLabel(["Sample program for exploring the admissions demo.", "رشته نمونه برای آزمایش فرایند پذیرش نمایشی."]),
    applicationStartDisplayDate: START, applicationEndDisplayDate: END,
    applicationStartPreRegistrationDate: START, applicationEndPreRegistrationDate: END,
    applicationStartRegistrationDate: START, applicationEndRegistrationDate: END,
    branchMainImage: card.branchMainImage, branchCountryLogo: card.countryLogo,
    branchCityRegionTitle: mockLabel(row.campus.city), branchCityLat: row.campus.lat, branchCityLong: row.campus.lon,
    branchCountryRegionTitle: card.countryRegionTitle, branchProvinceRegionTitle: card.provinceRegionTitle,
    duration: card.duration, languageProficiency: "B2", minDegreeRequired: mockLabel(row.degree === 2 ? ["High school diploma", "دیپلم"] : degrees[2]),
    minGPA: "14", tuitionFee: card.tuitionFee, applicationFee: card.applicationFee,
    preRegistrationFee: 40, registrationFee: 100, translationFee: 35,
  };
}
