import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { RootLayoutProps } from "@/types/app/general.types";
import BaseLayout from "../_components/Infrastructure/BaseLayout/BaseLayout";

export const metadata: Metadata = {
  title: "Islamic Azad University",
  description: "Islamic Azad University",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout(props: RootLayoutProps) {
  const { locale } = await props.params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  //Enable static rendering
  setRequestLocale(locale);

  return <BaseLayout locale={locale}>{props.children}</BaseLayout>;
}
