import { getSession } from "next-auth/react";
import { getMockCourseDetail } from "./studyCatalog";

const SAMPLE_DOCUMENT = "/images/demo-document.svg";
const DEMO_COURSE = 1001;
const SEEDED_ACCEPTED = 701;
const SEEDED_RETURNED = 702;
const SEEDED_REJECTED = 703;
const SEEDED_PENDING = 704;
export const mockFileTypes: Record<number, string> = {
  0: "degreeCertificate", 1: "transcriptCertificate", 2: "Passport",
  3: "residenceCertificate", 5: "passportPhoto", 6: "resume",
  7: "Statement.of.Purpose", 8: "pre.university.certificate",
};

type Draft = {
  id: number;
  course: number;
  status: number;
  date: string;
  academic?: { lastDegree: number; lastField: number; countryReceivingDegree: number; residenceRegion: number; citizenship: number; gpa: number };
  fileTypes?: number[];
};

type Academic = Draft["academic"] & { id?: string; courseId: number };

const demoDates = {
  future: "2028-01-15T10:00:00",
  created: "2026-06-01T10:00:00",
};

const seeds: Draft[] = [
  { id: SEEDED_ACCEPTED, course: DEMO_COURSE, status: 6, date: demoDates.created },
  { id: SEEDED_RETURNED, course: DEMO_COURSE, status: 2, date: demoDates.created },
  { id: SEEDED_REJECTED, course: DEMO_COURSE, status: 1, date: demoDates.created },
  { id: SEEDED_PENDING, course: DEMO_COURSE, status: 4, date: demoDates.created },
];

async function scope() {
  const session = await getSession();
  const account = session?.user?.sub || session?.user?.email;
  if (!account || typeof window === "undefined") throw new Error("Please sign in to the demo first.");
  return `fstudent-demo-admissions:v1:${account}`;
}

function read(key: string): Draft[] {
  try {
    const value = window.sessionStorage.getItem(key);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
}

function write(key: string, drafts: Draft[]) {
  // Save only demo status and catalogue selections. No uploaded bytes, passport,
  // identity details, institutional names, addresses or SAORG codes are stored.
  window.sessionStorage.setItem(key, JSON.stringify(drafts));
}

export async function getMockDraft(id: number) {
  const key = await scope();
  return read(key).find((row) => row.id === id) ?? seeds.find((row) => row.id === id);
}

export async function saveMockAcademic(data: NonNullable<Academic>) {
  getMockCourseDetail(data.courseId);
  const key = await scope();
  const drafts = read(key);
  const existing = drafts.find((row) => row.id === Number(data.id)) ?? seeds.find((row) => row.id === Number(data.id));
  const id = existing?.id ?? Math.max(1000, ...drafts.map((row) => row.id)) + 1;
  const { lastDegree, lastField, countryReceivingDegree, residenceRegion, citizenship, gpa } = data;
  const draft: Draft = {
    ...existing, id, course: data.courseId, status: existing?.status ?? 0,
    date: existing?.date ?? new Date().toISOString(),
    academic: { lastDegree, lastField, countryReceivingDegree, residenceRegion, citizenship, gpa },
  };
  write(key, [...drafts.filter((row) => row.id !== id), draft]);
  return id;
}

async function changeMockDraft(id: number, patch: Partial<Draft>) {
  const key = await scope();
  const drafts = read(key);
  const old = drafts.find((row) => row.id === id) ?? seeds.find((row) => row.id === id);
  if (!old) throw new Error("Demo application not found.");
  write(key, [...drafts.filter((row) => row.id !== id), { ...old, ...patch }]);
  return id;
}

export const setMockStatus = (id: number, status: number) => changeMockDraft(id, { status });
export const saveMockFiles = (id: number, fileTypes: number[]) =>
  changeMockDraft(id, { fileTypes: fileTypes.filter((type) => type in mockFileTypes) });

export async function getMockFiles(id: number) {
  const draft = await getMockDraft(id);
  return (draft?.fileTypes ?? []).map((typeId) => ({
    id: typeId + 1,
    fileType: mockFileTypes[typeId],
    url: SAMPLE_DOCUMENT,
  }));
}

export async function getMockRequests() {
  const key = await scope();
  const stored = read(key);
  const drafts = [...stored, ...seeds.filter(({ id }) => !stored.some((row) => row.id === id))];
  return drafts.map((draft) => {
    const course = getMockCourseDetail(draft.course);
    return {
      activeLink: true, branch: course.branchTitle, dateOfApplication: draft.date,
      degree: course.degreeTitle, fieldOfStudy: course.fieldsTitle, isExpired: false,
      reasonDto: [{ description: "", id: draft.id, title: "" }] as [{ description: string; id: number; title: string }],
      requestCreatedDate: draft.date, requestId: draft.id, courseId: draft.course,
      requestStatus: draft.status, semester: course.semesterTitle, studyGroup: course.groupTitle,
      timer: 86_400_000, username: "Demo applicant", interviewUrl: "", interviewStartDate: demoDates.future,
    };
  });
}
