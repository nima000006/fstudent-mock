import { postRequest } from "@/core/http-service/http-service";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation } from "@tanstack/react-query";

type ValidateOTPMobileResponse = {
  token: string;
};

type ValidateOtpOptions = {
  onSuccess?: (response: ValidateOTPMobileResponse) => void;
  onError?: (error: NetworkError) => void;
};
const selectMobileMethod = (
  verificationMobileNumberMethodId: number
): Promise<ValidateOTPMobileResponse> =>
  postRequest<null, ValidateOTPMobileResponse>(
    `/auth/api/v1/auth/international-student/forgot-password/phone-number/send-otp?verificationMobileNumberMethodId=${verificationMobileNumberMethodId}`,
    null,
    undefined,
    false,
    false,
    undefined,
    true
  );

export const useSelectMobileMethod = ({ onSuccess, onError }: ValidateOtpOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (verificationMobileNumberMethodId: number) =>
      selectMobileMethod(verificationMobileNumberMethodId),

    onSuccess: (response) => {
      if (response?.token) {
        localStorage.setItem("X-Temporary-Token", response.token);
      }
      onSuccess?.(response);
    },

    onError,
  });

  return {
    submit,
    isPending,
  };
};
