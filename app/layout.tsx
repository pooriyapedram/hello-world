import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "اُرگانا | مدیریت یکپارچه سازمان",
  description: "سامانه جامع مدیریت و عملیات سازمانی"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
