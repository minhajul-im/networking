import "@/style/global.css";
import NextTopLoader from "nextjs-toploader";
import { getLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { RootProvider } from "@/providers/provider";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <NextTopLoader color="#11cdb7" speed={400} showSpinner={false} />
        <NextIntlClientProvider>
          <RootProvider>
            {children}
            <div id="root-modal" />
          </RootProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
