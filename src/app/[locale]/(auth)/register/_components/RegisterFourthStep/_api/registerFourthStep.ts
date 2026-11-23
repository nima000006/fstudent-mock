import { postRequest, updateRequest } from "@/core/http-service/http-service";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation } from "@tanstack/react-query";

type UseSignInOptions = {
  onSuccess?: (response: number) => void;
  onError?: (error: NetworkError) => void;
};

type SignUpFourthStep = {
  otpCode: string;
  userTempId: number;
};
const signUpFourthStep = (model: SignUpFourthStep): Promise<number> =>
  updateRequest<SignUpFourthStep, number>(
    "/auth/api/v1/auth/telegramOtpValidate",
    // "https://gateway.staging.example.com/auth/api/v1/auth/telegramOtpValidate",
    model
  );

export const useSignUpFourthStep = ({ onSuccess, onError }: UseSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: SignUpFourthStep) => signUpFourthStep(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};

//new
type NewUseSignUpOptions = {
  onSuccess?: (response: { token: string }) => void;
  onError?: (error: NetworkError) => void;
};

type NewSignUpFourthStep = {
  otpCode: string;
  token: string;
};
const newSignUpFourthStep = (model: NewSignUpFourthStep): Promise<{ token: string }> =>
  postRequest<Omit<NewSignUpFourthStep, "token">, { token: string }>(
    "/auth/api/v1/auth/register/international-student/mobile/verify-otp",
    { otpCode: model.otpCode },
    {
      "X-Temporary-Token": model?.token,
    } as any
  );

export const useNewSignUpFourthStep = ({ onSuccess, onError }: NewUseSignUpOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: NewSignUpFourthStep) => newSignUpFourthStep(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
