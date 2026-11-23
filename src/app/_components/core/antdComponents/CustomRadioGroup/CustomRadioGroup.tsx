import { Radio } from "antd";
import { CustomRadioGroupProps } from "./@types/@customRadioGroup";
import FormItem from "antd/es/form/FormItem";
import "./_customRadioGroup.css";

const CustomRadioGroup = ({
  children,
  label,
  containerClassName,
  radioClassName,
  options,
  value,
  onChange,
  // hasCustomOptionsTransformer,
  // customOptionsTransformer,
  name,
  className,
  rules,
  isLoading,
  defaultValue,
  disabled,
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
  hasVerticalLabel = false,
  ...otherProps
}: CustomRadioGroupProps) => {
  return (
    <FormItem
      label={label}
      htmlFor={name}
      className={`${hasVerticalLabel && "vertical-label"} ${className ? className : ""}`}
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
      <Radio.Group
        className={`${radioClassName && radioClassName}`}
        options={options}
        name={name}
        defaultValue={defaultValue}
        disabled={disabled}
        value={value}
        onChange={onChange}
        {...otherProps}
      >
        {children}
      </Radio.Group>
    </FormItem>
  );
};

export default CustomRadioGroup;
