import { postRequest } from "@/core/http-service/http-service";
import { useMutation } from "@tanstack/react-query";
import { SendOtpMobileRequest, SendOtpMobileResponse, SendOtpRequest, SendOtpResponse, UseSendOtpOptions } from "./types/userAccount.types";

// تابعی که API رو صدا می‌زنه
const forgetPassword = (model: SendOtpRequest): Promise<SendOtpResponse> =>
  postRequest<SendOtpRequest, SendOtpResponse>(
    "/auth/api/v1/auth/international-student/forgot-password/email/send-otp",
    model,
    undefined,
    true,
    false,
    undefined,
    true
  );

// hook
export const useForgetPasswordAccount = ({ onSuccess, onError }: UseSendOtpOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: SendOtpRequest) => forgetPassword(model),
    onSuccess: (response: SendOtpResponse) => {
      // token رو تو header set می‌کنیم
      if (response?.token) {
        // برای axios interceptor می‌تونیم از localStorage استفاده کنیم
        localStorage.setItem("X-Temporary-Token", response.token);
      }

      // فراخوانی callback اصلی
      onSuccess?.(response);
    },
    onError,
  });

  return {
    submit,
    isPending,
  };
};

const forgetPasswordMobile = (model: SendOtpMobileRequest): Promise<SendOtpResponse> =>
  postRequest<SendOtpMobileRequest, SendOtpResponse>(
    "/auth/api/v1/auth/international-student/forgot-password/phone-number",
    model,
    undefined,
    true
  );

// hook
export const useForgetPasswordMobileAccount = ({
  onSuccess,
  onError,
}: UseSendOtpOptions) => {
  const { mutate: submit, isPending } = useMutation({
    mutationFn: (model: SendOtpMobileRequest) => forgetPasswordMobile(model),
    onSuccess: (response: SendOtpMobileResponse) => {
      // token رو تو header set می‌کنیم
      if (response?.token) {
        // برای axios interceptor می‌تونیم از localStorage استفاده کنیم
        localStorage.setItem("X-Temporary-Token", response.token);
      }

      // فراخوانی callback اصلی
      onSuccess?.(response);
    },
    onError,
  });

  return {
    submit,
    isPending,
  };
};
