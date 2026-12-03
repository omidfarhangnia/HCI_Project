import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/lib/StoreProvider";
import { ToastProvider } from "@/components/Toast/Toast";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: "دست به دست",
  description:
    "سامانه دست به دست، سامانه مورد اعتماد جهت خرید و فروش  محصولات دست دوم",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="min-h-full flex flex-col font-vazir bg-background text-foreground antialiased">
        <StoreProvider>
          <ToastProvider>{children}</ToastProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
