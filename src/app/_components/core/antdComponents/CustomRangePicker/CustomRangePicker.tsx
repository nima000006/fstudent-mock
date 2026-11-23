import { forwardRef, useEffect, useState } from "react";
import { DatePicker, FormInstance, GetRef } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { Rule } from "antd/es/form";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import "./_customRangePicker.css";
import FormItem from "antd/es/form/FormItem";

type CustomRangePickerProps = {
  label?: string;
  name: string;
  className?: string;
  defaultValue?: any;
  placeholder?: [string, string];
  // otherProps?: CalendarProps & DatePickerProps;
  rules?: Rule[];
  // value?: any;
  disabled?: boolean;
  variant?: "filled" | "outlined" | "borderless" | undefined;
  allowClear?: boolean;
  autoFocus?: boolean;
  disabledDate?: (currentDate: any) => boolean;
  style?: React.CSSProperties;
  popupStyle?: React.CSSProperties;
  onPanelChange?: any;
  onOpenChange?: any;
  picker?: "date" | "week" | "month" | "quarter" | "year";
  size?: "large" | "middle" | "small";
  customContainerClass?: string;
  form?: FormInstance<any>;
  isLoading?: boolean;
  hasVerticalLabel?: boolean;
  onChange?: any;
};

dayjs.extend(utc);
dayjs.extend(timezone);

const CustomRangePicker = forwardRef<
  GetRef<typeof DatePicker.RangePicker>,
  CustomRangePickerProps
>(
  (
    {
      label,
      name,
      className,
      placeholder,
      rules,
      disabled,
      allowClear = true,
      autoFocus = false,
      disabledDate,
      style = {},
      variant,
      onPanelChange,
      onOpenChange,
      size,
      popupStyle = {},
      picker = "date",
      // Todo[saman]: defaultValue not used yet
      //defaultValue,
      form,
      isLoading = false,
      hasVerticalLabel = true,
    },
    ref
  ) => {
    const [newDefaultValue, setNewDefaultValue] = useState<Dayjs | Dayjs[] | string>("");
    // const [formField, setFormField] = useState(form?.getFieldValue(name));
    // const formField = form?.getFieldValue(name);

    // ! test new version
    useEffect(() => {
      setNewDefaultValue(form?.getFieldValue(name));
      // form?.setFieldsValue({
      //   [name]: form?.getFieldValue(name),
      // });

      // setFormField(form?.getFieldValue(name));
    }, [form?.getFieldValue(name)]);

    // const dayJsString =
    //   formField instanceof Array ? JSON.stringify(formField) : dayjs(formField).valueOf();

    // useEffect(() => {
    //   if (formField) {
    //     if (formField instanceof Array) {
    //       setNewDefaultValue(formField?.map((item) => dayjs(item)));
    //     } else {
    //       setNewDefaultValue(dayjs(formField));
    //     }
    //   }
    //   // FOR THE CASE OF IF WE DIDN'T SET ANYTHING IN DATE BUT WE WANT THE 'NOW' TO BE PRE SELECTED
    //   // if (hasNullInitiator) {
    //   //   setNewDefaultValue(dayjs());
    //   // }
    //   // if (!formField && forceRerender) {
    //   //   setNewDefaultValue("");
    //   // }
    // }, [dayJsString]);

    return (
      <FormItem
        label={label}
        htmlFor={name}
        className={`${hasVerticalLabel && "vertical-label"} ${className ? className : ""}`}
        name={name}
        rules={rules}
        hasFeedback={true}
        shouldUpdate={isLoading}
      >
        {/* <DatePicker /> */}
        <DatePicker.RangePicker
          id={name}
          name={name}
          placeholder={placeholder}
          disabled={disabled}
          allowClear={allowClear}
          autoFocus={autoFocus}
          disabledDate={disabledDate}
          style={style}
          onPanelChange={onPanelChange}
          onOpenChange={onOpenChange}
          size={size}
          key={newDefaultValue?.toString()}
          popupStyle={popupStyle}
          picker={picker}
          variant={variant}
          defaultValue={
            newDefaultValue && Array.isArray(newDefaultValue)
              ? (newDefaultValue.map((val) => dayjs(val)) as any)
              : undefined
          }
          // onChange={(
          //   dates: NoUndefinedRangeValueType<Dayjs> | null,
          //   dateStrings: [string, string]
          // ) => {
          //   if (dates) {
          //     form?.setFieldsValue({
          //       [name]: dates.map(
          //         (date) => date?.toISOString() // Store ISO string or any desired format
          //       ),
          //     });
          //   } else {
          //     form?.setFieldsValue({ [name]: null });
          //   }

          //   if (typeof onChange === "function") {
          //     onChange(dates, dateStrings);
          //   }
          // }}

          ref={ref}
        />
      </FormItem>
    );
  }
);

CustomRangePicker.displayName = "CustomRangePicker";

export default CustomRangePicker;
