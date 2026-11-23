import { Input } from "antd";
import { forwardRef } from "react";
import { TextAreaRef } from "antd/es/input/TextArea";
import { CustomTextAreaProps } from "./@types/@customTextArea";
import "./_customTextArea.css";
import FormItem from "antd/es/form/FormItem";

const CustomTextArea = forwardRef<TextAreaRef, CustomTextAreaProps>(
  (
    {
      className,
      placeholder,
      autoSize,
      disabled = false,
      //Form Item props
      name,
      rules,
      label,
      colon = false,
      dependencies,
      valuePropName,
      validateStatus,
      validateFirst = false,
      validateDebounce,
      trigger,
      validateTrigger,
      tooltip,
      // required = false,
      preserve = true,
      noStyle = false,
      normalize,
      maxLength,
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
      hasVerticalLabel = true,
      ...props
    },
    ref
  ) => {
    const { TextArea } = Input;

    return (
      <div className="custom-text-area-container">
        <FormItem
          label={label}
          htmlFor={name}
          name={name}
          className={`${hasVerticalLabel && "vertical-label"} ${className ? className : ""}`}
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
          // required={required}
          preserve={preserve}
          noStyle={noStyle}
          normalize={normalize}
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
          <TextArea
            id={name}
            name={name}
            aria-label={label}
            placeholder={placeholder}
            disabled={disabled}
            autoSize={autoSize}
            ref={ref}
            maxLength={maxLength}
            {...props}
          />
        </FormItem>
      </div>
    );
  }
);

CustomTextArea.displayName = "CustomTextArea";
export default CustomTextArea;
