import { FormInstance } from "antd";
import {
  AdditionalFormType,
  CountryResidence,
} from "../../AdditionalInfo/_api/AdditionalInfoApi.types";
import { NetworkError } from "@/types/http-errors.interface";

export type SaorgConfirmationProps = {
  data: CountryResidence | undefined;
  prev: () => void;
  next: () => void;
  form: FormInstance<AdditionalFormType>;
};

export type SendPreRegistrationRequest = {
  address: string;
  cityResidenceId: number;
  fatherName: null | string;
  maritalId: number;
  parentNationalityId: null | number;
  religionId: null | number;
  saorgCode: string;
  zipCode: string;
};

export type UsePreRegistrationOptions = {
  onSuccess?: (response: number) => void;
  onError?: (error: NetworkError) => void;
};
