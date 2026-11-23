import { postRequest } from "@/core/http-service/http-service";
import { NetworkError } from "@/types/network-error.interface";
import { useMutation } from "@tanstack/react-query";

type UseSignInOptions = {
  onSuccess?: (response: unknown) => void;
  onError?: (error: NetworkError) => void;
};

type UpdatePassword = {
  password: string;
  confirmPassword: string;
};

const setNewPassword = (model: UpdatePassword): Promise<unknown> =>
  postRequest<UpdatePassword, unknown>(
    "/auth/api/v1/auth/international-student/forgot-password/email/set-password",
    model,
    undefined,
    false,
    false,
    undefined,
    true
  );

export const useSetNewPassword = ({ onSuccess, onError }: UseSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: UpdatePassword) => setNewPassword(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
