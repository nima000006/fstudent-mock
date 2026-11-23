import FooterLogo from "@/lib/UI/FooterLogo/FooterLogo";
import { useTranslations } from "next-intl";

const FooterDescription = () => {
  const t = useTranslations("");
  return (
    <section className="flex flex-col gap-4">
      <main>
        <FooterLogo />
      </main>
      <p className="text-sm text-gray-400 hidden md:block">{t("footer_description")}</p>
    </section>
  );
};

export default FooterDescription;
