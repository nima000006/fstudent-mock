import { useTranslations } from "next-intl";

const SingleVerticalItem = ({
  title,
  value,
  icon,
}: {
  title: string;
  value?: string;
  icon?: React.ReactNode | string;
}) => {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-1 ">
      <span className="text-sm text-text-400">{t(`${title}`)}</span>

      <div className="flex bg-bg-3 justify-between items-center border rounded-lg border-neutral-500 py-1 px-2 text-sm text-text-100">
        <span> {value ? value : "-"}</span>
        {icon && icon}
      </div>
    </div>
  );
};

export default SingleVerticalItem;
