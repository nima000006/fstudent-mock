import { updateRequest } from "@/core/http-service/http-service";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation } from "@tanstack/react-query";

type UseResendOtpOptions = {
  onSuccess?: (response: number) => void;
  onError?: (error: NetworkError) => void;
};

type ResendOTPRequest = {
  tempId: string;
  type: "1" | "2";
};

const resendOtp = (model: ResendOTPRequest): Promise<number> =>
  updateRequest<ResendOTPRequest, number>(
    `/auth/api/v1/auth/resendEmailOrTelegram/${model.tempId}/${model.type}`,
    model
  );

export const useResendOtp = ({ onSuccess, onError }: UseResendOtpOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: ResendOTPRequest) => resendOtp(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
