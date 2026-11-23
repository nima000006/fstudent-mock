import { useTranslations } from "next-intl";
import { FieldBoxProps } from "./fieldBox.types";

const FieldBox = ({icon , title ,data }:FieldBoxProps) => {
    const t = useTranslations("");

    //* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ Main TSX ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */
  return (
    <section className="flex gap-2 items-center  p-1 cursor-pointer">
      <div className="p-2 rounded-[5px] bg-neutral-100 dark:bg-bg-2">
        {icon}
      </div>
      <div className=" flex flex-col">
        <h3 className="text-neutral-700 dark:text-neutral-300">{t(title)}</h3>
        <h3 className="font-medium text-50">{data}</h3>
      </div>
    </section>
  );
};
export default FieldBox;
