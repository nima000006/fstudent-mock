import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["en", "tr", "kr", "fa", "ar"],
  // locales: ["en", "tr", "kr", "fa", "ar", "fr", "es", "ru", "ja", "de"],

  // Used when no locale matches
  defaultLocale: "en",

  // We could translate pathnames if needed 👇
  // pathnames: {
  //   '/': '/',
  //   '/pathnames': {
  //     en: '/pathnames',
  //     de: '/pfadnamen'
  //   }
  // }
});

// export type Pathnames = keyof typeof routing.pathnames;
export type Locale = (typeof routing.locales)[number];

// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const { Link, redirect, usePathname, useRouter, getPathname, permanentRedirect } =
  createNavigation(routing);
