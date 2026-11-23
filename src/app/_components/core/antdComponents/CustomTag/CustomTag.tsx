import { forwardRef, ReactNode } from "react";
import { GetProps, GetRef, Tag } from "antd";
import "./_customTag.css";

type CustomTagProps = {
  children: ReactNode;
  staticWidth?: number;
} & GetProps<typeof Tag>;

const CustomTag = forwardRef<GetRef<typeof Tag>, CustomTagProps>(
  ({ children, staticWidth, className, ...props }, ref) => {
    return (
      <Tag
        ref={ref}
        className={`custom-tag-main-container ${className ? className : ""}`}
        {...props}
        style={{ width: staticWidth }}
      >
        {children}
      </Tag>
    );
  }
);

CustomTag.displayName = "CustomTag";

export default CustomTag;
