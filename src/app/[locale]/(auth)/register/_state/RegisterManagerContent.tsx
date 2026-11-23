import { createContext, ReactNode, useReducer } from "react";

type CountryCode = {
  label: string;
  title: string;
  value: string;
  key: number;
  item: {
    id: number;
    title: string;
    value: string;
  };
  code: number;
};

type ID_PHONE_EMAIL_COUNTRY = {
  id: { token: string };
  email: string;
  countryCode: CountryCode;
  phone: string;
  firstStepToken: string;
};

type FirstStepAction = {
  type: "ADD_ID_EMAIL_PHONE_COUNTRY";
  payload: {
    id: { token: string };
    email: string;
    phone: string;
    countryCode: CountryCode;
    firstStepToken: string;
  };
};

type SecondStepAction = {
  type: "ADD_EMAIL_CODE";
  payload: { emailCode: string; secondStepToken: string };
};

type ThirdStepAction = {
  type: "ADD_OTP_PLATFORM";
  payload: { otpPlatform: string; thirdStepToken: string };
};
type FourthStepAction = {
  type: "ADD_TELEGRAM_CODE";
  payload: { telegramCode: string; fourthStepToken: string };
};
type FifthStepAction = {
  type: "ADD_USER_INFORMATION_CONFIRM";
  payload: { fifthStepToken: string };
};
type SixthStepAction = {
  type: "ADD_PASSWORD_AND_CONFIRM";
  payload: { password: string; confirmPassword: string; access_token: string };
};

type Action =
  | FirstStepAction
  | SecondStepAction
  | ThirdStepAction
  | FourthStepAction
  | FifthStepAction
  | SixthStepAction;

type State = {
  id: { token: string };
  email: string;
  countryCode: CountryCode;
  phone: string;
  emailCode: string;
  otpPlatform: string;
  password: string;
  confirmPassword: string;
  telegramCode: string;
  access_token: string;
  firstStepToken: string;
  secondStepToken: string;
  thirdStepToken: string;
  fourthStepToken: string;
  fifthStepToken: string;
};

type ContextValue = {
  state: State;
  addIdEmailPhoneAndCountry: ({
    id,
    email,
    countryCode,
    phone,
  }: ID_PHONE_EMAIL_COUNTRY) => void;
  addEmailCode: ({
    emailCode,
    secondStepToken,
  }: {
    emailCode: string;
    secondStepToken: string;
  }) => void;
  addOtpPlatform: ({
    otpPlatform,
    thirdStepToken,
  }: {
    otpPlatform: string;
    thirdStepToken: string;
  }) => void;
  addTelegramCode: ({
    telegramCode,
    fourthStepToken,
  }: {
    telegramCode: string;
    fourthStepToken: string;
  }) => void;
  addUserInfo: ({ fifthStepToken }: { fifthStepToken: string }) => void;
  addPasswordAndConfirmPassword: ({
    password,
    confirmPassword,
    access_token,
  }: {
    password: string;
    confirmPassword: string;
    access_token: string;
  }) => void;
  //   removeService: (id: number, name: string, image: string) => void;
  //   addService: (id: number, name: string, image: string) => void;
  //   setSelectedBranches: (branches: ServiceManageMentBranchType[]) => void;
  //   drawerUpdated: () => void;
};

export const RegisterManagerContext = createContext<ContextValue>({} as ContextValue);

const registerManagerReducer: (state: State, action: Action) => State = (
  state: State,
  action: Action
) => {
  const { type, payload } = action;
  switch (type) {
    case "ADD_ID_EMAIL_PHONE_COUNTRY":
      return {
        ...state,
        id: payload.id,
        email: payload.email,
        phone: payload.phone,
        countryCode: payload.countryCode,
        firstStepToken: payload.firstStepToken,
      };
    case "ADD_EMAIL_CODE":
      return {
        ...state,
        emailCode: payload.emailCode,
        secondStepToken: payload.secondStepToken,
      };
    case "ADD_OTP_PLATFORM":
      return {
        ...state,
        otpPlatform: payload.otpPlatform,
        thirdStepToken: payload.thirdStepToken,
      };
    case "ADD_TELEGRAM_CODE":
      return {
        ...state,
        telegramCode: payload.telegramCode,
        fourthStepToken: payload.fourthStepToken,
      };
    case "ADD_USER_INFORMATION_CONFIRM":
      return {
        ...state,
        fifthStepToken: payload.fifthStepToken,
      };
    case "ADD_PASSWORD_AND_CONFIRM":
      return {
        ...state,
        password: payload?.password,
        confirmPassword: payload?.confirmPassword,
        access_token: payload?.access_token,
      };
    default:
      return state;
  }
};
const initialState: State = {
  countryCode: {
    code: 0,
    item: {
      id: 0,
      title: "",
      value: "",
    },
    key: 0,
    label: "",
    title: "",
    value: "",
  },
  email: "",
  id: { token: "" },
  phone: "",
  emailCode: "",
  otpPlatform: "",
  password: "",
  confirmPassword: "",
  telegramCode: "",
  access_token: "",
  firstStepToken: "",
  secondStepToken: "",
  thirdStepToken: "",
  fourthStepToken: "",
  fifthStepToken: "",
};

const RegisterManagerProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(registerManagerReducer, initialState);

  // add addIdEmailPhoneAndCountry
  const addIdEmailPhoneAndCountry = ({
    id,
    email,
    countryCode,
    phone,
    firstStepToken,
  }: ID_PHONE_EMAIL_COUNTRY) => {
    dispatch({
      type: "ADD_ID_EMAIL_PHONE_COUNTRY",
      payload: { id, email, countryCode, phone, firstStepToken },
    });
  };

  // add emailCode
  const addEmailCode = ({
    emailCode,
    secondStepToken,
  }: {
    emailCode: string;
    secondStepToken: string;
  }) => {
    dispatch({ type: "ADD_EMAIL_CODE", payload: { emailCode, secondStepToken } });
  };

  // addOtpPlatform
  const addOtpPlatform = ({
    otpPlatform,
    thirdStepToken,
  }: {
    otpPlatform: string;
    thirdStepToken: string;
  }) => {
    dispatch({ type: "ADD_OTP_PLATFORM", payload: { otpPlatform, thirdStepToken } });
  };

  // addTelegramCode
  const addTelegramCode = ({
    telegramCode,
    fourthStepToken,
  }: {
    telegramCode: string;
    fourthStepToken: string;
  }) => {
    dispatch({ type: "ADD_TELEGRAM_CODE", payload: { telegramCode, fourthStepToken } });
  };

  //addUserInfo;
  const addUserInfo = ({ fifthStepToken }: { fifthStepToken: string }) => {
    dispatch({ type: "ADD_USER_INFORMATION_CONFIRM", payload: { fifthStepToken } });
  };

  // addPassWord
  const addPasswordAndConfirmPassword = ({
    password,
    confirmPassword,
    access_token,
  }: {
    password: string;
    confirmPassword: string;
    access_token: string;
  }) => {
    dispatch({
      type: "ADD_PASSWORD_AND_CONFIRM",
      payload: { password, confirmPassword, access_token },
    });
  };

  return (
    <RegisterManagerContext.Provider
      value={{
        state,
        addIdEmailPhoneAndCountry,
        addEmailCode,
        addOtpPlatform,
        addTelegramCode,
        addUserInfo,
        addPasswordAndConfirmPassword,
      }}
    >
      {children}
    </RegisterManagerContext.Provider>
  );
};

export default RegisterManagerProvider;
