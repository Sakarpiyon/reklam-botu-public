import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reklam Botu Panel",
  description: "Yerel reklam yönetim paneli"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
