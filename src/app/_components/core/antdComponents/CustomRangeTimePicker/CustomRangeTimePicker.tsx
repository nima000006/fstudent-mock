import { ReactNode, forwardRef } from "react";
import { ColProps, GetRef, TimePicker } from "antd";
import { Rule } from "antd/es/form";
import { LabelTooltipType } from "antd/es/form/FormItemLabel";
import { FormLabelAlign, NamePath, Store } from "antd/es/form/interface";
import FormItem, { FeedbackIcons } from "antd/es/form/FormItem";
import dayjs from "dayjs";
import { SizeType } from "antd/es/config-provider/SizeContext";

import "./_customRangeTimePicker.css";

type CustomTimePickerProps = {
  name?: string;
  className?: string;
  customContainerClass?: string;
  isLoading?: boolean;
  label?: ReactNode;
  help?: ReactNode;
  rules?: Rule[];
  autoFocus?: boolean;
  // defaultValue: RangeValue<dayjs.Dayjs> | undefined;
  defaultValue: any;
  disabled?: boolean;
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
  use12Hours?: boolean | undefined;
  required?: boolean;
  preserve?: boolean;
  noStyle?: boolean;
  hidden?: boolean;
  placeholder?: [string, string] | undefined;
  disabledDate?: ((date: dayjs.Dayjs) => boolean) | undefined;
  normalize?: ((value: any, prevValue: any, allValues: Store) => any) | undefined;
  messageVariables?: Record<string, string>;
  labelCol?: ColProps;
  labelAlign?: FormLabelAlign;
  initialValue?: any;
  size?: SizeType;
  allowClear?:
    | boolean
    | {
        clearIcon?: ReactNode;
      };
  hasFeedback?:
    | boolean
    | {
        icons: FeedbackIcons;
      };
  getValueProps?: (value: any) => Record<string, unknown>;
  getValueFromEvent?: (...args: any) => any;
  key?: any;
  extra: ReactNode;
};
const CustomRangeTimePicker = forwardRef<
  GetRef<typeof TimePicker.RangePicker>,
  CustomTimePickerProps
>(
  (
    {
      className,
      placeholder,
      size,
      autoFocus,
      defaultValue,
      use12Hours,
      disabled,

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
      messageVariables,
      labelCol,
      labelAlign = "right",
      initialValue,
      hidden = false,
      help,
      getValueProps,
      hasFeedback = false,
      getValueFromEvent,
      disabledDate,
      allowClear,
      key,
      extra,
    },
    ref
  ) => {
    return (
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
        <TimePicker.RangePicker
          defaultValue={defaultValue}
          autoFocus={autoFocus}
          size={size}
          placeholder={placeholder}
          use12Hours={use12Hours}
          disabled={disabled}
          name={name}
          id={name}
          disabledDate={disabledDate}
          allowClear={allowClear}
          key={key}
          ref={ref}
        />
      </FormItem>
    );
  }
);
CustomRangeTimePicker.displayName = "CustomRangeTimePicker";
export default CustomRangeTimePicker;
