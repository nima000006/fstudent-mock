import { postRequest } from "@/core/http-service/http-service";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation } from "@tanstack/react-query";

type ValidateOTPResponse = {
  token: string;
};

type ValidateOTPBody = {
  otpCode: string;
};

type ValidateOtpOptions = {
  onSuccess?: (response: ValidateOTPResponse) => void;
  onError?: (error: NetworkError) => void;
};
const validateOtpUpdate = (model: ValidateOTPBody): Promise<ValidateOTPResponse> =>
  postRequest<ValidateOTPBody, ValidateOTPResponse>(
    "/auth/api/v1/auth/international-student/forgot-password/email/verify-otp",
    model,
    undefined,
    false,
    false,
    undefined,
    true
  );

export const useValidateOtpUpdate = ({ onSuccess, onError }: ValidateOtpOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: ValidateOTPBody) => validateOtpUpdate(model),
    onSuccess: (response: ValidateOTPResponse) => {
      // token رو تو localStorage set می‌کنیم
      if (response?.token) {
        localStorage.setItem("X-Temporary-Token", response.token);
      }

      // callback اصلی
      onSuccess?.(response);
    },
    onError,
  });

  return {
    submit,
    isPending,
  };
};

const validateOtpMobileUpdate = (model: ValidateOTPBody): Promise<ValidateOTPResponse> =>
  postRequest<ValidateOTPBody, ValidateOTPResponse>(
    "/auth/api/v1/auth/international-student/forgot-password/phone-number/verify-otp",
    model,
    undefined,
    false,
    false,
    undefined,
    true
  );

export const useValidateOtpMobileUpdate = ({
  onSuccess,
  onError,
}: ValidateOtpOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: ValidateOTPBody) => validateOtpMobileUpdate(model),
    onSuccess: (response: ValidateOTPResponse) => {
      // token رو تو localStorage set می‌کنیم
      if (response?.token) {
        localStorage.setItem("X-Temporary-Token", response.token);
      }

      // callback اصلی
      onSuccess?.(response);
    },
    onError,
  });

  return {
    submit,
    isPending,
  };
};
