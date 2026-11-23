import { Cascader, GetProps } from "antd";
import FormItem from "antd/es/form/FormItem";

export type CustomCascaderProps = GetProps<typeof Cascader> & GetProps<typeof FormItem>;
