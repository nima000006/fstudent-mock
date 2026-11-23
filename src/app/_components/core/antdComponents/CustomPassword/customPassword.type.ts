import { GetProps } from "antd";
import FormItem from "antd/es/form/FormItem";
import Password from "antd/es/input/Password";

export type CustomPasswordProps = GetProps<typeof Password> &
  GetProps<typeof FormItem> & { hasVerticalLabel?: boolean };
