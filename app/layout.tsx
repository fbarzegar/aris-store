import type { Metadata } from "next";
// import { NextIntlClientProvider } from "next-intl";
import localFont from "next/font/local";
import "./globals.css";
import Header from "../components/layout/header/header";
import Footer from "../components/layout/footer";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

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
    <html
      lang="fa"
      dir="rtl"
      className={cn(vazirMatnFont.className, "font-sans", geist.variable)}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <TooltipProvider> {children} </TooltipProvider>
        <Footer />
      </body>
    </html>
  );
}
