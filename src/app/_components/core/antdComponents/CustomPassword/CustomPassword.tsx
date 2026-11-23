import { GetRef, Input } from "antd";
import { forwardRef, useState } from "react";
import FormItem from "antd/es/form/FormItem";
import { CustomPasswordProps } from "./customPassword.type";
import "./_customPassword.css";

const CustomPassword = forwardRef<GetRef<typeof Input>, CustomPasswordProps>(
  (
    {
      type = "text",
      label = "",
      name,
      className,
      placeholder,
      rules,
      size,
      addonBefore,
      maxLength,

      // form items props
      colon = false,
      dependencies,
      valuePropName,
      validateStatus,
      validateFirst = false,
      validateDebounce,
      trigger,
      validateTrigger,
      tooltip,
      shouldUpdate = false,
      // required = false,
      preserve = true,
      noStyle = false,
      normalize,
      messageVariables,
      labelCol,
      labelAlign = "right",
      initialValue,
      hidden = false,
      help,
      getValueProps,
      hasFeedback = false,
      getValueFromEvent,
      extra,
      rootClassName,
      ...otherProps //todo check every component that uses this not properly
    },
    ref
  ) => {
    const [passwordVisible, setPasswordVisible] = useState(false);

    const { Password } = Input;
    // const handleNormalize = useCallback((value: any) => {
    //   if (value == null) return "";
    //   if (typeof value === "string") {
    //     return farsiNumberToEnglish(value);
    //   }
    //   return value;
    // }, []);
    return (
      <section className="w-full custom-password-root">
        <FormItem
          label={label}
          htmlFor={name}
          className={className}
          name={name}
          rules={rules}
          colon={colon}
          dependencies={dependencies}
          valuePropName={valuePropName}
          validateStatus={validateStatus}
          validateFirst={validateFirst}
          validateDebounce={validateDebounce}
          trigger={trigger}
          validateTrigger={validateTrigger}
          tooltip={tooltip}
          shouldUpdate={shouldUpdate}
          // required={required}
          preserve={preserve}
          noStyle={noStyle}
          // normalize={handleNormalize}
          messageVariables={messageVariables}
          labelCol={labelCol}
          labelAlign={labelAlign}
          initialValue={initialValue}
          hidden={hidden}
          help={help}
          hasFeedback={hasFeedback}
          getValueProps={getValueProps}
          extra={extra}
          getValueFromEvent={getValueFromEvent}
        >
          <Password
            className="text-text-400"
            id={name}
            aria-label={label === null ? "entry label" : label?.toString()}
            name={name}
            placeholder={placeholder}
            type={type}
            size={size}
            addonBefore={addonBefore}
            maxLength={maxLength}
            visibilityToggle={{
              visible: passwordVisible,
              onVisibleChange: setPasswordVisible,
            }}
            ref={ref}
            {...otherProps}
          />
        </FormItem>
      </section>
    );
  }
);

CustomPassword.displayName = "CustomPassword";
export default CustomPassword;
