import { Link } from "@/i18n/routing";
import { menuItems } from "@/lib/UI/NavigationLinks/menuItems";
import { useTranslations } from "next-intl";

const FooterNavigation = () => {
  const t = useTranslations("");
  return (
    <section className="grid grid-cols-2">
      <aside>
        <h3 className="font-bold text-xl text-primary-400">{t("categories")}</h3>
        {menuItems?.map((item) => {
          return (
            <Link
              href={item?.href}
              key={item?.href}
              className="flex flex-col text-text-50 mt-4"
            >
              {t(item?.title)}
            </Link>
          );
        })}
      </aside>
      <aside>
        <h3 className="font-bold text-xl text-primary-400">{t("quick_access")}</h3>
        <Link href={"/study-finder"} className="flex flex-col text-text-50 mt-4">
          {t("apply")}
        </Link>
      </aside>
    </section>
  );
};

export default FooterNavigation;
