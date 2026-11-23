import { Problem } from "@/types/http-errors.interface";

export const messageResolver = (message: string | undefined | Problem) => {
  switch (message) {
    case "Invalid email format.":
      return "invalid_email_format";
    case "invalid username or password.":
      return "invalid_username_or_password";
    case "Email is not valid.":
      return "Email_is_not_valid";
    case "network error":
      return "network_error";
    case "unauthorize access":
      return "unauthorize_access";
    case "server error":
      return "server_error";
    case "service not found":
      return "service_not_found";
    case "Wrong username or password":
      return "invalid_username_or_password";
    case "unknown error":
      return "unknown_error";
    default:
      break;
  }
};
