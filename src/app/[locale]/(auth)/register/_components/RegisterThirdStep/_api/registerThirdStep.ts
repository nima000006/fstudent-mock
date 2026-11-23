import { postRequest, updateRequest } from "@/core/http-service/http-service";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation } from "@tanstack/react-query";

type UseSignInOptions = {
  onSuccess?: (response: number) => void;
  onError?: (error: NetworkError) => void;
};

type SignUpThirdStep = {
  emailCode: string;
  tempId: number;
};

const signUpThirdStep = (model: SignUpThirdStep): Promise<number> =>
  updateRequest<SignUpThirdStep, number>(
    "/auth/api/v1/auth/verifyEmail",
    // "https://gateway.staging.example.com/auth/api/v1/auth/verifyEmail",
    model
  );

export const useSignUpThirdStep = ({ onSuccess, onError }: UseSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: SignUpThirdStep) => signUpThirdStep(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};

//new
type UseSignUpOptions = {
  onSuccess?: (response: { token: string }) => void;
  onError?: (error: NetworkError) => void;
};

type SignUpNewThirdStep = {
  verificationMethod: number;
  token: string;
};

const signUpNewThirdStep = (model: SignUpNewThirdStep): Promise<{ token: string }> =>
  postRequest<undefined, { token: string }>(
    `/auth/api/v1/auth/register/international-student/mobile/send-otp?verificationMobileNumberMethodId=${model?.verificationMethod}`,
    undefined,
    {
      "X-Temporary-Token": model?.token,
    } as any
  );

export const useSignUpNewThirdStep = ({ onSuccess, onError }: UseSignUpOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: SignUpNewThirdStep) => signUpNewThirdStep(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
