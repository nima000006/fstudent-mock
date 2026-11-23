import { NetworkError } from "@/types/network-error.interface";

export type UseSignInOptions = {
  onSuccess?: (response: unknown) => void;
  onError?: (error: NetworkError) => void;
};

export type UpdatePassword = {
  password: string;
  confirmPassword: string;
};