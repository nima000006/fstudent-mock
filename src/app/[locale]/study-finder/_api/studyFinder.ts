import { getRequest, postRequest } from "@/core/http-service/http-service";
import { isMockEnabled, resolveMock } from "@/lib/mock/mockRequest";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ALL_COURSES_BY_COURSE_ADVANCE_FILTER_REQUEST_RESULT_MOCK,
  BRANCH_STUDY_GROUP_WITH_DEGREES_RESULT_LIST_MOCK,
  COUNTRIES_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_RESULT_LIST_MOCK,
  COURSE_DETAIL_RESULT_MOCK,
  DEGREES_MODEL_LIST_MOCK,
  FIELDS_OF_STUDY_RESULT_LIST_MOCK,
  PROVINCE_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_RESULT_LIST_MOCK,
  SEMESTER_BY_GROUP_ID_BRANCH_DEGREE_FIELD_RESULT_LIST_MOCK,
} from "../helper/mock/studyFinderMockData";
import {
  AllCoursesByCourseAdvanceFilterRequestModel,
  AllCoursesByCourseAdvanceFilterRequestOptions,
  AllCoursesByCourseAdvanceFilterRequestResult,
  BranchStudyGroupWithDegreesModel,
  BranchStudyGroupWithDegreesResult,
  CountriesBranchGroupWithDegreesAndFieldsModel,
  CountriesBranchGroupWithDegreesAndFieldsOptions,
  CountriesBranchGroupWithDegreesAndFieldsResult,
  CourseDetailResult,
  DegreesModel,
  FieldsOfStudyModel,
  FieldsOfStudyResult,
  ProvinceBranchGroupWithDegreesAndFieldsModel,
  ProvinceBranchGroupWithDegreesAndFieldsOptions,
  ProvinceBranchGroupWithDegreesAndFieldsResult,
  SemesterByGroupIdBranchDegreeFieldModel,
  SemesterByGroupIdBranchDegreeFieldOptions,
  SemesterByGroupIdBranchDegreeFieldResult,
  UseBranchStudyGroupWithDegreesOptions,
  UseFieldsOfStudyOptions,
} from "./studyFinder.types";

// get Degrees list
const getDegreesByGroupId = (groupId: number | null): Promise<DegreesModel[]> => {
  if (isMockEnabled()) {
    return resolveMock(DEGREES_MODEL_LIST_MOCK);
  }
  return getRequest<DegreesModel[]>(
    `fstudent-backend/api/v1/course/degreesByGroupId?studyGroupIdList=${groupId}`,
    undefined,
    true
  );
};

export const useDegreesByGroupId = (groupId: number | null) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["degreesByGroupId", groupId],
    queryFn: () => getDegreesByGroupId(groupId),
    enabled: !!groupId,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// get field of study list
const getFieldsOfStudy = (model: FieldsOfStudyModel): Promise<FieldsOfStudyResult[]> => {
  if (isMockEnabled()) {
    return resolveMock(FIELDS_OF_STUDY_RESULT_LIST_MOCK);
  }
  return postRequest<FieldsOfStudyModel, FieldsOfStudyResult[]>(
    "fstudent-backend/api/v1/course/getAllFieldsWithDegreesAndGroupId",
    model,
    undefined,
    true
  );
};

export const useFieldsOfStudy = ({ onSuccess, onError }: UseFieldsOfStudyOptions) => {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (model: FieldsOfStudyModel) => getFieldsOfStudy(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    isSuccess,
    data,
  };
};

// get branches
const getBranchStudyGroupWithDegrees = (
  model: BranchStudyGroupWithDegreesModel
): Promise<BranchStudyGroupWithDegreesResult[]> => {
  if (isMockEnabled()) {
    return resolveMock(BRANCH_STUDY_GROUP_WITH_DEGREES_RESULT_LIST_MOCK);
  }
  return postRequest<BranchStudyGroupWithDegreesModel, BranchStudyGroupWithDegreesResult[]>(
    "fstudent-backend/api/v1/branch/branchStudyGroupWithDegrees&fields",
    model,
    undefined,
    true
  );
};

export const useBranchStudyGroupWithDegrees = ({
  onSuccess,
  onError,
}: UseBranchStudyGroupWithDegreesOptions) => {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (model: BranchStudyGroupWithDegreesModel) =>
      getBranchStudyGroupWithDegrees(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    isSuccess,
    data,
  };
};

// semester
const getSemesterByGroupIdBranchDegreeField = (
  model: SemesterByGroupIdBranchDegreeFieldModel
): Promise<SemesterByGroupIdBranchDegreeFieldResult[]> => {
  if (isMockEnabled()) {
    return resolveMock(SEMESTER_BY_GROUP_ID_BRANCH_DEGREE_FIELD_RESULT_LIST_MOCK);
  }
  return postRequest<
    SemesterByGroupIdBranchDegreeFieldModel,
    SemesterByGroupIdBranchDegreeFieldResult[]
  >(
    "fstudent-backend/api/v1/course/allSemestersByGroupIdBranchDegreeField",
    model,
    undefined,
    true
  );
};

export const useSemesterByGroupIdBranchDegreeField = ({
  onSuccess,
  onError,
}: SemesterByGroupIdBranchDegreeFieldOptions) => {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (model: SemesterByGroupIdBranchDegreeFieldModel) =>
      getSemesterByGroupIdBranchDegreeField(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    isSuccess,
    data,
  };
};

// country
const getCountriesBranchGroupWithDegreesAndFields = (
  model: CountriesBranchGroupWithDegreesAndFieldsModel
): Promise<CountriesBranchGroupWithDegreesAndFieldsResult[]> => {
  if (isMockEnabled()) {
    return resolveMock(COUNTRIES_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_RESULT_LIST_MOCK);
  }
  return postRequest<
    CountriesBranchGroupWithDegreesAndFieldsModel,
    CountriesBranchGroupWithDegreesAndFieldsResult[]
  >(
    "fstudent-backend/api/v1/basicInformation/countriesBranchStudyGroupWithDegrees&fields&branch&semester",
    model,
    undefined,
    true
  );
};

export const useCountriesBranchGroupWithDegreesAndFields = ({
  onSuccess,
  onError,
}: CountriesBranchGroupWithDegreesAndFieldsOptions) => {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (model: CountriesBranchGroupWithDegreesAndFieldsModel) =>
      getCountriesBranchGroupWithDegreesAndFields(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    isSuccess,
    data,
  };
};

// province
const getProvinceBranchGroupWithDegreesAndFields = (
  model: ProvinceBranchGroupWithDegreesAndFieldsModel
): Promise<ProvinceBranchGroupWithDegreesAndFieldsResult[]> => {
  if (isMockEnabled()) {
    return resolveMock(PROVINCE_BRANCH_GROUP_WITH_DEGREES_AND_FIELDS_RESULT_LIST_MOCK);
  }
  return postRequest<
    ProvinceBranchGroupWithDegreesAndFieldsModel,
    ProvinceBranchGroupWithDegreesAndFieldsResult[]
  >(
    "fstudent-backend/api/v1/basicInformation/provincesBranchStudyGroupWithDegrees&fields&branch&semester&country",
    model,
    undefined,
    true
  );
};

export const useProvinceBranchGroupWithDegreesAndFields = ({
  onSuccess,
  onError,
}: ProvinceBranchGroupWithDegreesAndFieldsOptions) => {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (model: ProvinceBranchGroupWithDegreesAndFieldsModel) =>
      getProvinceBranchGroupWithDegreesAndFields(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    isSuccess,
    data,
  };
};

// study finder list
const getAllCoursesByCourseAdvanceFilterRequest = (
  model: AllCoursesByCourseAdvanceFilterRequestModel
): Promise<AllCoursesByCourseAdvanceFilterRequestResult> => {
  if (isMockEnabled()) {
    return resolveMock(ALL_COURSES_BY_COURSE_ADVANCE_FILTER_REQUEST_RESULT_MOCK);
  }
  return postRequest<
    AllCoursesByCourseAdvanceFilterRequestModel,
    AllCoursesByCourseAdvanceFilterRequestResult
  >("fstudent-backend/api/v1/course/allCoursesByAdvanceFilter", model, undefined, true);
};

export const useAllCoursesByCourseAdvanceFilterRequest = ({
  onSuccess,
  onError,
}: AllCoursesByCourseAdvanceFilterRequestOptions) => {
  const { mutate, isPending, data } = useMutation({
    mutationFn: (model: AllCoursesByCourseAdvanceFilterRequestModel) =>
      getAllCoursesByCourseAdvanceFilterRequest(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    mutate,
    isPending,
    data,
  };
};

// get course detail
const getCourseDetail = (courseId: string): Promise<CourseDetailResult> => {
  if (isMockEnabled()) {
    return resolveMock({
      ...COURSE_DETAIL_RESULT_MOCK,
      id: Number(courseId) || COURSE_DETAIL_RESULT_MOCK.id,
    });
  }
  return getRequest<CourseDetailResult>(
    `fstudent-backend/api/v1/course/courseDetail/${courseId}`,
    undefined,
    true
  );
};

export const useCourseDetail = (courseId: string) => {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["courseDetail"],
    queryFn: () => getCourseDetail(courseId),
  });
  return {
    data,
    isFetching,
    isError,
  };
};
