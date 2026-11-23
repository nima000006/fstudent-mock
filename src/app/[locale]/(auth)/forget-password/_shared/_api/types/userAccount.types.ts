import { NetworkError } from "@/types/network-error.interface";


export type SendOtpRequest = {
  email: string;
};

export type SendOtpResponse = {
  token: string;
};
export type SendOtpMobileRequest = {
  mobileNumber: string;
  regionMobileNumberId: number;
};

export type SendOtpMobileResponse = {
  token: string;
};

export type UseSendOtpOptions = {
  onSuccess?: (response: SendOtpResponse) => void;
  onError?: (error: NetworkError) => void;
};