import { GetRef, Segmented } from "antd";
import { forwardRef } from "react";
import { GetProps } from "antd";
import "./_customSegmented.css";

type CustomSegmentedProps = GetProps<typeof Segmented> & {
  className?: string;
};

const CustomSegmented = forwardRef<GetRef<typeof Segmented>, CustomSegmentedProps>(
  ({ className, ...props }, ref) => {
    return (
      <Segmented
        className={`custom-segmented-main-container ${className ? className : ""}`}
        ref={ref}
        {...props}
      />
    );
  }
);

CustomSegmented.displayName = "CustomSegmented";

export default CustomSegmented;
