import { postRequest } from "@/core/http-service/http-service";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation } from "@tanstack/react-query";

type UseSignInOptions = {
  onSuccess?: (response: { token: string }) => void;
  onError?: (error: NetworkError) => void;
};

type SignUpFirstStep = {
  email: string;
  mobileNumber: string;
  regionMobileNumberId: number;
};

const signUpFirstStep = (model: SignUpFirstStep): Promise<{ token: string }> =>
  postRequest<SignUpFirstStep, { token: string }>(
    "/auth/api/v1/auth/register/international-student/email/send-otp",
    // "https://gateway.staging.example.com/auth/api/v1/auth/registerUserWithEmailAndTelegram",
    model
  );

export const useSignUpFirstStep = ({ onSuccess, onError }: UseSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: SignUpFirstStep) => signUpFirstStep(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
