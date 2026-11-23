import QueryProvider from "@/providers/react-query-provider";
import { dana, roboto } from "@/utils/fonts/fontUtils";
import { getTextDirection } from "@/utils/global/globalUtil";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { ThemeProvider } from "next-themes";
import NextTopLoader from "nextjs-toploader";
import { Header } from "../Header";
import { Footer } from "../Footer";
import AntdConfigProviderWrapper from "@/lib/UI/AntdConfigProviderWrapper/AntdConfigProviderWrapper";
import { App } from "antd";
import AuthProvider from "@/providers/auth-provider";

type BaseLayoutProps = {
  children: React.ReactNode;
  locale: string;
};

export default async function BaseLayout({ children, locale }: BaseLayoutProps) {
  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={getTextDirection(locale)}
      className={`${dana.variable} ${roboto.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        className={`min-h-screen grid grid-rows-[68x_1fr_auto] antialiased relative bg-bg-0 text-text-50 dark:bg-bg-0 dark:text-text-50`}
      >
        <ThemeProvider enableSystem attribute="class" defaultTheme="dark">
          <AuthProvider>
            <QueryProvider>
              <NextTopLoader showSpinner={false} color="var(--primary-600)" />
              <AntdRegistry>
                <AntdConfigProviderWrapper>
                  <App notification={{ placement: "bottomLeft", stack: true }}>
                    <NextIntlClientProvider messages={messages}>
                      <Header locale={locale} />
                      <main className="min-h-dvh">{children}</main>
                      <Footer />
                    </NextIntlClientProvider>
                  </App>
                </AntdConfigProviderWrapper>
              </AntdRegistry>
            </QueryProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
