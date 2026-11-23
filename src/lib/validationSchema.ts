import { Rule } from "antd/es/form";
import { NamePath } from "antd/es/form/interface";

export const REQUIRED_RULE = {
  required: true,
  message: "اطلاعات ضروری می باشد.",
};
export const CUSTOM_REQUIRED_RULE = (errorMsg: string) => {
  return { required: true, message: errorMsg };
};

export const MIN_LENGTH_RULE = (length: number) => {
  return {
    min: length,
    message: `لطفا بیشتر از ${length} کاراکتر وارد نمائید.`,
  };
};

export const MAX_LENGTH_RULE = (length: number) => {
  return {
    max: length,
    message: `لطفا کمتر از ${length} کاراکتر وارد نمائید.`,
  };
};

export const LENGTH_RULE = (length: number) => {
  return {
    len: length,
    message: `${length} رقمی`,
  };
};

export const HOME_PHONE_RULE = {
  pattern: new RegExp(/^0[0-9]{10}$/),
  message: "لطفا شماره تلفن را با فرمت مناسب وارد نمائید.",
};

export const POSTAL_CODE_RULE = {
  pattern: new RegExp(/^\d{10}$/),
  message: "لطفا کدپستی را با فرمت مناسب وارد نمائید.",
};

export const NUMBER_RULE = {
  // pattern: new RegExp(/^[0-9]/),
  pattern: new RegExp(/^\d+$/),
  message: "لطفا عدد وارد نمائید.",
};

export const NUMBER_MAX_RULE: (max: number) => Rule = (max) => {
  return {
    type: "number",
    max: max,
    message: `عدد وارد شده باید کمتر از ${max} باشد.`,
  };
};

//not used
export const TIME_RULE = {
  pattern: new RegExp(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
  message: "لطفا با فرمت  00:00 وارد کنید.",
};

export const ZERO_RULE = {
  pattern: new RegExp(/^([1-9][0-9]*)|([0]+)$/),
  message: "رقم وارد شده نمی تواند با صفر شروع شود.",
};

export const CUSTOM_INPUT_NUMBER_MAX_RULE =
  (getFieldValue: NamePath, filedName: string, max: number) => () => {
    if (Number(getFieldValue(filedName))?.toString()?.length > max) {
      return Promise.reject(new Error(` عدد وارد شده باید کمتر از ${max} کاراکتر باشد.`));
    }
    return Promise.resolve();
  };

export const CUSTOM_INPUT_NUMBER_MIN_RULE =
  (getFieldValue: NamePath, filedName: string, min: number) => () => {
    if (Number(getFieldValue(filedName))?.toString()?.length < min) {
      return Promise.reject(
        new Error(` عدد وارد شده باید بیشتر از ${min} کاراکتر باشد.`)
      );
    }
    return Promise.resolve();
  };
