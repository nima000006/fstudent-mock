import { getRequest } from "@/core/http-service/http-service";
import { isMockEnabled, resolveMock } from "@/lib/mock/mockRequest";
import { useQuery } from "@tanstack/react-query";
import {
  ALL_CITY_RESPONSE_LIST_MOCK,
  ALL_MARITAL_RESPONSE_LIST_MOCK,
  ALL_PROVINCE_RESPONSE_LIST_MOCK,
  ALL_RELIGION_RESPONSE_LIST_MOCK,
  CITIES_BY_PROVINCE_MOCK,
  COUNTRY_RESIDENCE_MOCK,
} from "../helper/mock/AdditionalInfoApiMockData";
import {
  AllMaritalResponse,
  AllProvinceResponse,
  AllReligionResponse,
  CountryResidence,
} from "./AdditionalInfoApi.types";

// GET RELIGION
const getAllReligionFn = (): Promise<AllReligionResponse[]> => {
  if (isMockEnabled()) {
    return resolveMock(ALL_RELIGION_RESPONSE_LIST_MOCK);
  }
  return getRequest<AllReligionResponse[]>(
    "/fstudent-backend/api/v1/basicInformation/religions",
    undefined,
    true
  );
};

export const usePreRegistrationReligion = (enabled: boolean) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["allReligion"],
    queryFn: getAllReligionFn,
    enabled,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// GET MARITAL
const getMaritalFn = (): Promise<AllMaritalResponse[]> => {
  if (isMockEnabled()) {
    return resolveMock(ALL_MARITAL_RESPONSE_LIST_MOCK);
  }
  return getRequest<AllMaritalResponse[]>(
    "/fstudent-backend/api/v1/basicInformation/marital-type",
    undefined,
    true
  );
};

export const usePreRegistrationMarital = (enabled: boolean) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["maritalType"],
    queryFn: getMaritalFn,
    enabled,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// GET COUNTRY OF RESIDENCE
const getCountryResidenceFn = (): Promise<CountryResidence> => {
  if (isMockEnabled()) {
    return resolveMock(COUNTRY_RESIDENCE_MOCK);
  }
  return getRequest<CountryResidence>("/fstudent-backend/api/v1/fStudent/user");
};

export const usePreRegistrationCountryResidence = () => {
  const { data, isFetching } = useQuery({
    queryKey: ["preRegisterCountryResidence"],
    queryFn: getCountryResidenceFn,
  });
  return {
    data,
    isFetching,
  };
};

// province
const getAllProvinceFn = (id: number | null): Promise<AllProvinceResponse[]> => {
  if (isMockEnabled()) {
    return resolveMock(ALL_PROVINCE_RESPONSE_LIST_MOCK);
  }
  return getRequest<AllProvinceResponse[]>(
    `/fstudent-backend/api/v1/basicInformation/provinces/${id}`
  );
};

export const usePreRegistrationProvince = (id: number | null) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["allProvince", id],
    queryFn: () => getAllProvinceFn(id),
    enabled: !!id,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};

// city
const getAllCityFn = (id: number | null): Promise<AllProvinceResponse[]> => {
  if (isMockEnabled()) {
    return resolveMock(
      (id && CITIES_BY_PROVINCE_MOCK[id]) || ALL_CITY_RESPONSE_LIST_MOCK
    );
  }
  return getRequest<AllProvinceResponse[]>(
    `/fstudent-backend/api/v1/basicInformation/cities/${id}`
  );
};

export const usePreRegistrationCity = (id: number | null) => {
  const { data, isFetching, isSuccess } = useQuery({
    queryKey: ["allResidenceCity", id],
    queryFn: () => getAllCityFn(id),
    enabled: !!id,
  });
  return {
    data,
    isFetching,
    isSuccess,
  };
};
