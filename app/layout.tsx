import type { Metadata } from "next";
// import { NextIntlClientProvider } from "next-intl";
import localFont from "next/font/local";
import "./globals.css";
import Header from "./components/layout/header/header";
import Footer from "./components/layout/footer";

const vazirMatnFont = localFont({
  src: [
    {
      path: "./fonts/Vazirmatn-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Vazirmatn-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Vazirmatn-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "چوب شأن | فروشگاه آنلاین مبلمان",
  description: "مبلمانی در شأن خانهی شما",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={vazirMatnFont.className}>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
