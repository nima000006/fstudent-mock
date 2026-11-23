import { createContext, ReactNode, useReducer } from "react";

type FirstStepActionWithEmail = {
  type: "ADD_EMAIL";
  payload: { email: string };
};
type FirstStepActionWithPhone = {
  type: "ADD_PHONE";
  payload: { phone: string; countryCode: string; regionMobileNumberId: number };
};

type AddOtpAction = {
  type: "ADD_OTP";
  payload: { otpCode: string };
};

type Action = FirstStepActionWithEmail | FirstStepActionWithPhone | AddOtpAction;

type State = {
  email: string;
  otpCode: string;
  password: string;
  telegramNumber: string;
  countryCode: string;
  regionMobileNumberId: number;
};

type ContextValue = {
  state: State;
  addIdPhoneAndCountry: ({ email }: { email: string }) => void;
  addPhoneAndCountryCode: ({
    phone,
    countryCode,
    regionMobileNumberId,
  }: {
    phone: string;
    countryCode: string;
    regionMobileNumberId: number;
  }) => void;
  addOtpCode: ({ otpCode }: { otpCode: string }) => void;

  //   removeService: (id: number, name: string, image: string) => void;
  //   addService: (id: number, name: string, image: string) => void;
  //   setSelectedBranches: (branches: ServiceManageMentBranchType[]) => void;
  //   drawerUpdated: () => void;
};

export const ForgetPasswordManagerContext = createContext<ContextValue>(
  {} as ContextValue
);

const registerManagerReducer: (state: State, action: Action) => State = (
  state: State,
  action: Action
) => {
  const { type, payload } = action;
  switch (type) {
    case "ADD_EMAIL":
      return {
        ...state,
        email: payload.email,
      };
    case "ADD_PHONE":
      let phone = payload.phone;
      let countryCode = payload.countryCode;

      if (phone?.startsWith("0")) {
        phone = phone.substring(1);
      }
      if (countryCode?.startsWith("+")) {
        countryCode = countryCode.substring(1);
      }
      return {
        ...state,
        telegramNumber: phone,
        countryCode,
        regionMobileNumberId: payload.regionMobileNumberId,
      };
    case "ADD_OTP":
      return {
        ...state,
        otpCode: payload.otpCode,
      };

    default:
      return state;
  }
};
const initialState: State = {
  email: "",
  otpCode: "",
  password: "",
  telegramNumber: "",
  regionMobileNumberId: 0,
  countryCode: "",
};

const ForgetPasswordManagerProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(registerManagerReducer, initialState);

  // add addIdEmailPhoneAndCountry
  const addIdPhoneAndCountry = ({ email }: { email: string }) => {
    dispatch({
      type: "ADD_EMAIL",
      payload: { email },
    });
  };

  // add emailCode
  const addOtpCode = ({ otpCode }: { otpCode: string }) => {
    dispatch({ type: "ADD_OTP", payload: { otpCode } });
  };

  // addOtpPlatform
  const addPhoneAndCountryCode = ({
    phone,
    countryCode,
    regionMobileNumberId,
  }: {
    phone: string;
    countryCode: string;
    regionMobileNumberId: number;
  }) => {
    dispatch({
      type: "ADD_PHONE",
      payload: { phone, countryCode, regionMobileNumberId },
    });
  };

  // addOtpCode
  //   const addOtpCode = ({ telegramCode }: { telegramCode: string }) => {
  //     dispatch({ type: "ADD_TELEGRAM_CODE", payload: { telegramCode } });
  //   };

  return (
    <ForgetPasswordManagerContext.Provider
      value={{
        state,
        addIdPhoneAndCountry,
        addPhoneAndCountryCode,
        addOtpCode,
      }}
    >
      {children}
    </ForgetPasswordManagerContext.Provider>
  );
};

export default ForgetPasswordManagerProvider;
