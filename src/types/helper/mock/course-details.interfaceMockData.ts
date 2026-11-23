/** Auto-generated mock data from API/feature types. Adjust values as needed for local UI work. */

import type { CourseDetails } from "../../course-details.interface";
import { CourseLevel } from "@/utils/enums/course-level.enum";

export const COURSE_DETAILS_MOCK: CourseDetails = {
  title: "نمونه title",
  basePrice: 1,
  numberOfLectures: 1,
  level: "level-mock",
  numOfStudents: 10,
  duration: "duration-mock",
  isDownloadable: true,
  numOfReviews: 1,
  isFree: true,
  subTitle: "نمونه subTitle",
  averageReviewRating: 1,
  profileImageId: 1,
  authorName: "نمونه authorName",
  recordStatus: "recordStatus-mock",
  authorSpecialty: "authorSpecialty-mock",
  videoUrl: "https://example.com",
  coverImageId: 1,
  description: "نمونه description",
  frequentlyAskedQuestions: [
    {
      id: 1,
      question: "نمونه question",
      answer: "نمونه answer",
    },
  ],
  levelNumber: CourseLevel.Beginners,
};
