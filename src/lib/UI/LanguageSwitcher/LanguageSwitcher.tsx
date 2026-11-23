"use client";
import { FC, useRef, useState } from "react";
import { useOnClickOutside } from "usehooks-ts";
import { Link, usePathname } from "@/i18n/routing";
import { PiCaretDown, PiTranslate } from "react-icons/pi";
import { useSearchParams } from "next/navigation";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";

type Locale = {
  value: string;
  title: string;
};
const LanguageSwitcher: FC<{ locale: string }> = ({ locale }) => {
  const [isOptionsExpanded, setIsOptionsExpanded] = useState(false);
  const ref = useRef<any>(null);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useOnClickOutside(ref, () => setIsOptionsExpanded(false));

  const options: Locale[] = [
    { value: "English", title: "en" },
    { value: "العربية", title: "ar" },
    { value: "Türkçe", title: "tr" },
    { value: "Kurdish", title: "kr" },
    { value: "فارسی", title: "fa" },
    // { value: "Deutsche", title: "de" },
    // { value: "Français", title: "fr" },
    // { value: "Español", title: "es" },
    // { value: "Русский", title: "ru" },
    // { value: "日本語", title: "ja" },
  ];

  const constructUrl = () => {
    const params = searchParams.toString(); // Get current query parameters
    return `${pathname}?${params ? `${params}` : ""}`; // Preserve params and add lang if needed
  };

  return (
    <div
      className="flex items-center gap-1 hover:text-primary transition-colors"
      ref={ref}
    >
      <span className="relative flex items-center">
        <CustomButton
          className="flex gap-1 cursor-pointer items-center max-w-fit h-[40px] !px-1"
          onClick={() => setIsOptionsExpanded(!isOptionsExpanded)}
          onBlur={() => setIsOptionsExpanded(false)}
        >
          <PiTranslate />
          <span className="text-base-25 dark:text-white">{locale}</span>
          <PiCaretDown />
        </CustomButton>
        {/* // Todo[saman]: antd version */}
        {/* <Select 
        //   className="text-destructive inline-flex w-full items-center justify-between gap-3"
        size="small"
        options={options}
        style={{ minWidth: "100px" }}
        defaultValue={selectedLocale}
        onChange={(_, info) => {
          router.push(`/${(info as Locale)?.title}/${urlSegments.join("/")}`);
        }}
      /> */}

        {isOptionsExpanded && (
          <span className="flex flex-col gap-2 absolute top-1/2 mt-2 w-max backdrop-blur-sm bg-bg-1 text-text-50 shadow-md rounded-lg p-4 z-10">
            {options.map((lang) => {
              return (
                <Link
                  key={lang.title}
                  href={constructUrl()}
                  locale={lang.title}
                  // href={`/${lang.title}/${urlSegments.join("/")}`}
                  className={`${
                    locale === lang.title
                      ? "bg-primary text-white rounded-md py-1 px-4 text-center"
                      : "text-text-50 text-center"
                  }`}
                >
                  <button
                    lang={lang.title}
                    onMouseDown={(e) => {
                      e.preventDefault();
                    }}
                  >
                    {lang.value}
                  </button>
                </Link>
              );
            })}
          </span>
        )}
      </span>
    </div>
  );
};

export default LanguageSwitcher;
