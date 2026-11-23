import { postRequest, updateRequest } from "@/core/http-service/http-service";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation } from "@tanstack/react-query";

type UseSignInOptions = {
  onSuccess?: (response: number) => void;
  onError?: (error: NetworkError) => void;
};

type SignUpSecondStep = {
  emailCode: string;
  tempId: number;
};

const signUpSecondStep = (model: SignUpSecondStep): Promise<number> =>
  updateRequest<SignUpSecondStep, number>(
    "/auth/api/v1/auth/verifyEmail",
    // "https://gateway.staging.example.com/auth/api/v1/auth/verifyEmail",
    model
  );

export const useSignUpSecondStep = ({ onSuccess, onError }: UseSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: SignUpSecondStep) => signUpSecondStep(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};

//  new version
type NewSignUpSecondStep = {
  otpCode: string;
  token: string;
};

type NewUseSignInOptions = {
  onSuccess?: (response: { token: string }) => void;
  onError?: (error: NetworkError) => void;
};

const newSignUpSecondStep = (model: NewSignUpSecondStep): Promise<{ token: string }> =>
  postRequest<Omit<NewSignUpSecondStep, "token">, { token: string }>(
    "/auth/api/v1/auth/register/international-student/email/verify-otp",
    // "https://gateway.staging.example.com/auth/api/v1/auth/verifyEmail",
    { otpCode: model.otpCode },
    {
      "X-Temporary-Token": model.token,
    } as any
  );

export const useNewSignUpSecondStep = ({ onSuccess, onError }: NewUseSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: NewSignUpSecondStep) => newSignUpSecondStep(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};

// resend email otp
type UseResendEmailOtpOptions = {
  onSuccess?: (response: { token: string }) => void;
  onError?: (error: NetworkError) => void;
};

type ResendEmailOtp = {
  token: string;
};

const resendEmailOtp = (model: ResendEmailOtp): Promise<{ token: string }> =>
  postRequest<undefined, { token: string }>(
    "/auth/api/v1/auth/register/international-student/email/resend-otp",
    undefined,
    {
      "X-Temporary-Token": model?.token,
    } as any
  );

export const useResendEmailOtp = ({ onSuccess, onError }: UseResendEmailOtpOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: ResendEmailOtp) => resendEmailOtp(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
