/** Auto-generated mock data from API/feature types. Adjust values as needed for local UI work. */

import type { CourseSummary } from "../../course-summary.interface";
import { CourseLevel } from "@/utils/enums/course-level.enum";

export const COURSE_SUMMARY_MOCK: CourseSummary = {
  id: 1,
  title: "نمونه title",
  courseCategoryId: 1,
  duration: "duration-mock",
  level: "level-mock",
  levelNumber: CourseLevel.Beginners,
  averageReviewRating: 1,
  numOfReviews: 1,
  coverImageId: 1,
  recordStatus: "recordStatus-mock",
  slug: "slug-mock",
  subTitle: "نمونه subTitle",
  isFree: true,
  basePrice: 1,
};
