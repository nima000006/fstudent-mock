import { useContext } from "react";
import { RegisterManagerContext } from "./RegisterManagerContent";

export const useRegisterManagerContext = () => {
  const ctx = useContext(RegisterManagerContext);

  if (!ctx) {
    throw new Error(
      "useRegisterManagerContext must be used inside <RegisterManagerProvider>"
    );
  }

  return ctx;
};
