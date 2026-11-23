import { useContext } from "react";
import { ForgetPasswordManagerContext } from "./forgetPasswordMangerContext";

export const useForgetPasswordManagerContext = () => {
  const ctx = useContext(ForgetPasswordManagerContext);

  if (!ctx) {
    throw new Error(
      "useForgetPasswordManagerContext must be used inside <ForgetPasswordManagerProvider>"
    );
  }

  return ctx;
};
