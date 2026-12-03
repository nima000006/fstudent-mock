import axios, {
  AxiosHeaders,
  AxiosRequestHeaders,
  AxiosResponse,
  GenericAbortSignal,
  InternalAxiosRequestConfig,
} from "axios";
import {
  errorHandler,
  networkErrorStrategy,
} from "@/core/http-service/http-error-strategies";
import { API_URL, USE_MOCK } from "@/configs/global";
import { ApiError } from "@/types/http-errors.interface";
import { getSession, signOut } from "next-auth/react";
import { getLocaleFromCookies } from "@/lib/getLocaleFromCookies";
import { redirect } from "@/i18n/routing";

// Extend AxiosRequestConfig to include custom flags
interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  skipAuth?: boolean; // Custom flag to skip the Authorization header
  SkipLanguage?: boolean; // Custom flag to skip the Accept Language
  signal?: GenericAbortSignal; // AbortController signal for request cancellation
  useTempToken?: boolean; // Temporary token
}

const httpService = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const axiosHeader = new AxiosHeaders();

// Request Interceptor
httpService.interceptors.request.use(
  async (config: CustomAxiosRequestConfig) => {
    if (!config.skipAuth) {
      const session = await getSession();
      if (session?.accessToken) {
        if (!config.headers) {
          config.headers = new AxiosHeaders();
        }
        (config.headers as AxiosHeaders).set(
          "Authorization",
          `Bearer ${session.accessToken}`
        );
      }
    }

    if (!config?.SkipLanguage) {
      const locale = getLocaleFromCookies();
      config.headers = config.headers || new AxiosHeaders();
      (config.headers as AxiosHeaders).set("Accept-Language", locale);
    }

    if (config.useTempToken && typeof window !== "undefined") {
      const tempToken = localStorage.getItem("X-Temporary-Token");
      if (tempToken) {
        config.headers ||= new AxiosHeaders();
        config.headers.set("X-Temporary-Token", tempToken);
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
httpService.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (error?.response) {
      const statusCode = error?.response?.status;

      if (statusCode >= 400) {
        const errorData: ApiError = error.response?.data;

        /**
         * 401 Unauthorized: Sign out and redirect to login
         *
         * The 5-minute buffer in auth.ts prevents most 401 errors through
         * automatic silent refresh. If a 401 occurs, it indicates:
         * - Token was invalidated on the server
         * - Clock skew between client and server
         * - Session is genuinely invalid
         *
         * We don't attempt to refresh here because NextAuth's JWT callback
         * only refreshes based on time, not on 401 errors. Attempting to
         * call getSession() again would return the same "valid" token that
         * the server just rejected, creating an infinite loop.
         *
         * Clean logout and re-authentication is the correct approach.
         */
        if (statusCode === 401) {
          const locale = getLocaleFromCookies() || "en";

          await signOut({ redirect: false });

          if (typeof window !== "undefined") {
            window.location.replace(`/${locale}/login?r=redirect&error=session_expired`);
          } else {
            redirect({
              href: "/login?r=redirect&error=session_expired",
              locale,
            });
          }

          return Promise.reject(error);
        }

        // Handle other status codes using strategy pattern
        if (errorHandler[statusCode]) {
          errorHandler[statusCode]({ errorData, error });
        }
      }
    } else {
      networkErrorStrategy();
    }

    return Promise.reject(error);
  }
);

async function apiBase<T>(url: string, options?: CustomAxiosRequestConfig): Promise<T> {
  if (USE_MOCK) throw new Error("This endpoint is unavailable in the local demo.");
  const response: AxiosResponse = await httpService(url, options);
  return response.data as T;
}

export async function getRequest<T>(
  url: string,
  headers?: AxiosRequestHeaders,
  skipAuth = false,
  SkipLanguage = false
): Promise<T> {
  const options: CustomAxiosRequestConfig = {
    headers: headers || axiosHeader,
    method: "GET",
    skipAuth,
    SkipLanguage,
  };
  return await apiBase<T>(url, options);
}

export async function postRequest<TModel, TResult>(
  url: string,
  data: TModel,
  headers?: AxiosRequestHeaders,
  skipAuth = false,
  SkipLanguage = false,
  signal?: AbortSignal,
  useTempToken = false
): Promise<TResult> {
  const options: CustomAxiosRequestConfig = {
    headers: headers || axiosHeader,
    method: "POST",
    data: JSON.stringify(data),
    skipAuth,
    SkipLanguage,
    signal,
    useTempToken,
  };
  return await apiBase<TResult>(url, options);
}

export async function updateRequest<TModel, TResult>(
  url: string,
  data: TModel,
  headers?: AxiosRequestHeaders,
  skipAuth = false,
  SkipLanguage = false
): Promise<TResult> {
  const options: CustomAxiosRequestConfig = {
    headers: headers || axiosHeader,
    method: "PUT",
    data: JSON.stringify(data),
    skipAuth,
    SkipLanguage,
  };
  return apiBase<TResult>(url, options);
}

export async function deleteRequest(
  url: string,
  headers?: AxiosRequestHeaders,
  skipAuth = false,
  SkipLanguage = false,
  signal?: AbortSignal
): Promise<void> {
  const options: CustomAxiosRequestConfig = {
    headers: headers || axiosHeader,
    method: "DELETE",
    skipAuth,
    SkipLanguage,
    signal,
  };
  return apiBase(url, options);
}

export async function postRequestWithUpload<TModel, TResult>(
  url: string,
  data: TModel,
  skipAuth = false,
  SkipLanguage = false
): Promise<TResult> {
  const headers = new AxiosHeaders();
  headers.set("Content-Type", "application/octet-stream");

  const options: CustomAxiosRequestConfig = {
    headers,
    method: "POST",
    data,
    skipAuth,
    SkipLanguage,
  };
  return await apiBase<TResult>(url, options);
}
