import { forwardRef } from "react";
import { GetRef, Select, SelectProps } from "antd";
import { Rule } from "antd/es/form";
import "./_customDataSelect.css";
import FormItem from "antd/es/form/FormItem";

type CustomDataSelectProps = {
  label?: string;
  name: string;
  className?: string;
  placeholder?: string;
  otherProps?: SelectProps;
  options: { value: string; label: string; key?: number; object: any }[];
  onChange?: any;
  defaultValue?: any; //string | string[] | number | number[] | LabeledValue | LabeledValue[];
  rules?: Rule[];
  isLoading?: boolean;
  onClick?: () => void;
  mode?: "multiple" | "tags";
  //   form?: FormInstance<any>;
};

const CustomDataSelect = forwardRef<GetRef<typeof Select>, CustomDataSelectProps>(
  (
    {
      label,
      name,
      className,
      options,
      onChange,
      rules,
      isLoading,
      onClick,
      placeholder,
      defaultValue,
      mode = "multiple",
      //   form,
      ...otherProps
    },
    ref
  ) => {
    return (
      <div className="custom-data-select-container">
        <FormItem
          label={label}
          htmlFor={name}
          className={className}
          name={name}
          rules={rules}
        >
          <Select
            {...otherProps}
            onChange={onChange}
            placeholder={placeholder}
            loading={isLoading}
            onClick={onClick}
            options={options}
            defaultValue={defaultValue}
            mode={mode}
            ref={ref}
          />
        </FormItem>
      </div>
    );
  }
);

CustomDataSelect.displayName = "CustomDataSelect";

export default CustomDataSelect;
