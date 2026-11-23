import { postRequest } from "@/core/http-service/http-service";
import { useMutation } from "@tanstack/react-query";
import { UpdatePassword, UseSignInOptions } from "./types/forgetPasswordLastStepMobile.types";

const setNewPasswordMobile = (model: UpdatePassword): Promise<unknown> =>
  postRequest<UpdatePassword, unknown>(
    "/auth/api/v1/auth/international-student/forgot-password/phone-number/set-password",
    model,
    undefined,
    false,
    false,
    undefined,
    true
  );

export const useSetNewPasswordMobile = ({ onSuccess, onError }: UseSignInOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: UpdatePassword) => setNewPasswordMobile(model),
    onSuccess: onSuccess,
    onError: onError,
  });

  return {
    submit,
    isPending,
  };
};
