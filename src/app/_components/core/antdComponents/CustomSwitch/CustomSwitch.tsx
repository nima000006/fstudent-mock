import { ColProps, GetProps, GetRef, Switch } from "antd";
import { Rule } from "antd/es/form";
import { ReactNode, forwardRef, useState } from "react";
import FormItem, { FeedbackIcons } from "antd/es/form/FormItem";
import { FormLabelAlign, NamePath, Store } from "antd/es/form/interface";
import { LabelTooltipType } from "antd/es/form/FormItemLabel";
import "./_customSwitch.css";

type CustomSwitchProps = GetProps<typeof Switch> & {
  className?: string;
  rules?: Rule[];
  valuePropName: string;
  label?: React.ReactNode;
  defaultChecked?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  loading?: boolean;
  onChange?: any;
  onClick?: any;

  //Form item props
  help?: React.ReactNode;
  name?: string;
  placeholder?: string;
  colon?: boolean;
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
};
const CustomSwitch = forwardRef<GetRef<typeof Switch>, CustomSwitchProps>(
  (
    {
      className,
      rules,
      valuePropName,
      label,
      defaultChecked = false,
      disabled = false,
      autoFocus = false,
      loading = false,
      onChange,
      onClick,
      //Form Item props
      // name,
      colon = false,
      dependencies,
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
      ...props
    },
    ref
  ) => {
    const [isChecked, setIsChecked] = useState<boolean>();

    return (
      <FormItem
        className={`custom-switch-container ${className ? className : ""}`}
        rules={rules}
        label={label}
        valuePropName={valuePropName}
        name={valuePropName}
        colon={colon}
        dependencies={dependencies}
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
        <Switch
          id={valuePropName}
          defaultChecked={defaultChecked}
          checked={isChecked}
          disabled={disabled}
          autoFocus={autoFocus}
          loading={loading}
          onChange={(checked: boolean) => {
            onChange?.(checked);
            setIsChecked(checked);
          }}
          onClick={onClick}
          ref={ref}
          {...props}
        />
      </FormItem>
    );
  }
);

CustomSwitch.displayName = "CustomSwitch";

export default CustomSwitch;
