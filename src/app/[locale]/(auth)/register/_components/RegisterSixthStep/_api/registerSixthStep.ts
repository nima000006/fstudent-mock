import { postRequest, updateRequest } from "@/core/http-service/http-service";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation } from "@tanstack/react-query";

export type SignInSixthStepResponse = {
  accessToken: {
    access_token: string;
    expires_in: number;
    refresh_expires_in: number;
    refresh_token: string;
    token_type: string;
    id_token: null;
    "not-before-policy": number;
    session_state: string;
    scope: string;
    error: null;
    error_description: null;
    error_uri: null;
  };
  completePrimaryInfo?: boolean;
};

type UseSignInOptions = {
  onSuccess?: (response: SignInSixthStepResponse) => void;
  onError?: (error: NetworkError) => void;
};

type SignUpSixthStep = {
  confirmPassword: string;
  emailCode: string;
  password: string;
  telegramCode: string;
  tempId: number;
};

const signUpSixthStep = (model: SignUpSixthStep): Promise<SignInSixthStepResponse> =>
  updateRequest<SignUpSixthStep, SignInSixthStepResponse>(
    "/auth/api/v1/auth/verifyTelegramNumber",
    // "https://gateway.staging.example.com/auth/api/v1/auth/verifyTelegramNumber",
    model
  );

export const useSignUpSixthStep = ({ onSuccess, onError }: UseSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: SignUpSixthStep) => signUpSixthStep(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};

//new
export type NewSignInSixthStepResponse = {
  accessToken: {
    access_token: string;
    expires_in: number;
    refresh_expires_in: number;
    refresh_token: string;
    token_type: string;
    id_token: null;
    "not-before-policy": number;
    session_state: string;
    scope: string;
    error: null;
    error_description: null;
    error_uri: null;
  };
  completePrimaryInfo?: boolean;
};

type NewUseSignInOptions = {
  onSuccess?: (response: NewSignInSixthStepResponse) => void;
  onError?: (error: NetworkError) => void;
};

type NewSignUpSixthStep = {
  password: string;
  confirmPassword: string;

  header: string;
};

const newSignUpSixthStep = (
  model: NewSignUpSixthStep
): Promise<NewSignInSixthStepResponse> =>
  postRequest<Omit<NewSignUpSixthStep, "header">, NewSignInSixthStepResponse>(
    "/auth/api/v1/auth/register/international-student/set-password",
    {
      password: model?.password,
      confirmPassword: model?.confirmPassword,
    },
    {
      "X-Temporary-Token": model.header,
    } as any
  );

export const useNewSignUpSixthStep = ({ onSuccess, onError }: NewUseSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: NewSignUpSixthStep) => newSignUpSixthStep(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
