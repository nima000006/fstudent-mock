import { forwardRef, ReactNode } from "react";
import { Cascader, ColProps, GetRef } from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { Rule } from "antd/es/form";
import FormItem, { FeedbackIcons } from "antd/es/form/FormItem";
import { FormLabelAlign, NamePath, Store } from "antd/es/form/interface";
import { LabelTooltipType } from "antd/es/form/FormItemLabel";
import { DefaultOptionType } from "antd/es/cascader";
import "./_customCascader.css";

type CustomCascaderProps = React.ComponentProps<typeof Cascader> & {
  label?: string;
  name?: string;
  placeholder?: string;
  className?: string;
  rules?: Rule[] | undefined;
  size?: SizeType;
  addonBefore?: React.ReactNode;
  maxLength?: number | undefined;

  //Form Item props
  colon?: boolean;
  valuePropName?: string;
  dependencies?: NamePath[];
  validateStatus?: "" | "success" | "warning" | "error" | "validating" | undefined;
  validateFirst?: boolean | "parallel" | undefined;
  validateDebounce?: number | undefined;
  trigger?: string | undefined;
  validateTrigger?: string | false | string[] | undefined;
  tooltip?: LabelTooltipType;
  required?: boolean;
  preserve?: boolean;
  noStyle?: boolean;
  hidden?: boolean;
  normalize?: ((value: any, prevValue: any, allValues: Store) => any) | undefined;
  messageVariables?: Record<string, string>;
  labelCol?: ColProps;
  labelAlign?: FormLabelAlign;
  initialValue?: any;
  hasFeedback?:
    | boolean
    | {
        icons: FeedbackIcons;
      };
  getValueProps?: (value: any) => Record<string, unknown>;
  getValueFromEvent?: (...args: any) => any;
  extra?: ReactNode;
  options?: DefaultOptionType[];
  help?: ReactNode;
  onChange?: any;
  hasVerticalLabel?: boolean;
};
const CustomCascader = forwardRef<GetRef<typeof Cascader>, CustomCascaderProps>(
  (
    {
      label,
      name,
      className,
      rules,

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
      options,
      extra,
      onChange,
      placeholder,
      rootClassName,
      hasVerticalLabel = true,
      ...otherProps
    },
    ref
  ) => {
    return (
      <FormItem
        label={label}
        htmlFor={name}
        className={`custom-cascader-container  ${hasVerticalLabel && "vertical-label"} ${className}`}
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
        <Cascader
          id={name}
          options={options}
          onChange={onChange}
          placeholder={placeholder}
          ref={ref}
          rootClassName={`cascader-root-class-name ${rootClassName}`}
          {...otherProps}
        />
      </FormItem>
    );
  }
);

CustomCascader.displayName = "CustomCascader";

export default CustomCascader;
