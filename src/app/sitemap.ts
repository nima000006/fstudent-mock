import { host } from "@/configs/global";
import { getPathname, Locale, routing } from "@/i18n/routing";
import { menuItems } from "@/lib/UI/NavigationLinks/menuItems";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return menuItems?.map((item) => getEntry(item?.href));
}

type Href = Parameters<typeof getPathname>[0]["href"];

function getEntry(href: Href) {
  return {
    url: getUrl(href, routing.defaultLocale),
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((locale) => [locale, getUrl(href, locale)])
      ),
    },
  };
}

function getUrl(href: Href, locale: Locale) {
  const pathname = getPathname({ locale, href });
  return host + pathname;
}
