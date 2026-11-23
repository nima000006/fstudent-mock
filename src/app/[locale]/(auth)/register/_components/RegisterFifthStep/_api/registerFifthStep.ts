import { getRequest, postRequest, updateRequest } from "@/core/http-service/http-service";
import { isMockEnabled, resolveMock } from "@/lib/mock/mockRequest";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation, useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import {
  COUNTRY_MODEL_LIST_MOCK,
  type CountryModel,
} from "../helper/mock/registerFifthStepMockData";

// GET COUNTRIES
const getAllCountriesFn = (): Promise<CountryModel[]> => {
  if (isMockEnabled()) {
    return resolveMock(COUNTRY_MODEL_LIST_MOCK);
  }
  return getRequest<CountryModel[]>(
    "/fstudent-backend/api/v1/basicInformation/countries"
  );
};

export const useAllCountries = (enabled: boolean) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["allCounties"],
    queryFn: getAllCountriesFn,
    enabled,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// UPDATE STUDENT
type UseSignInOptions = {
  onSuccess?: (response: boolean) => void;
  onError?: (error: NetworkError) => void;
};

type UpdateStudentModel = {
  birthDate: string;
  firstName: string;
  gender: number;
  lastName: string;
  middleName: string;
  nationalityRegionId: string;
  token: string;
};

const updateStudent = (model: UpdateStudentModel): Promise<boolean> => {
  if (isMockEnabled()) {
    return resolveMock(true);
  }
  return updateRequest<Omit<UpdateStudentModel, "token">, boolean>(
    "/fstudent-backend/api/v1/fStudent/updateFStudent",
    {
      birthDate: dayjs(model?.birthDate).format("YYYY-MM-DD"),
      firstName: model?.firstName,
      gender: model?.gender,
      lastName: model?.lastName,
      middleName: model?.middleName,
      nationalityRegionId: model?.nationalityRegionId,
    },
    {
      Authorization: `Bearer ${model?.token}`,
    } as any
  );
};

export const useUpdateStudent = ({ onSuccess, onError }: UseSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: UpdateStudentModel) => updateStudent(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};

// new
type UseFifthStepSignInOptions = {
  onSuccess?: (response: { token: string }) => void;
  onError?: (error: NetworkError) => void;
};

type SignUpFifthStepModel = {
  birthDate: string;
  firstname: string;
  genderId: number;
  lastname: string;
  middleName: string;
  nationalityRegionId: string;
  token: string;
};

const signUpFifthStep = (model: SignUpFifthStepModel): Promise<{ token: string }> => {
  if (isMockEnabled()) {
    return resolveMock({ token: model?.token || "mock-token" });
  }
  return postRequest<Omit<SignUpFifthStepModel, "token">, { token: string }>(
    "/auth/api/v1/auth/register/international-student/basic-information",
    {
      birthDate: dayjs(model?.birthDate).format("YYYY-MM-DD"),
      nationalityRegionId: model?.nationalityRegionId,
      firstname: model?.firstname,
      lastname: model?.lastname,
      middleName: model?.middleName,
      genderId: model?.genderId,
    },
    {
      "X-Temporary-Token": model?.token,
    } as any
  );
};

export const useSignUpFifthStep = ({ onSuccess, onError }: UseFifthStepSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: SignUpFifthStepModel) => signUpFifthStep(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
