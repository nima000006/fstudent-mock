import { CoursesByCourseAdvanceFilterType } from "@/app/[locale]/study-finder/_api/studyFinder.types";

export type ApplyNowModalProps = {
  open: boolean;
  onClose: () => void;
  data: CoursesByCourseAdvanceFilterType;
};
