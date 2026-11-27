import type { Metadata } from "next";
import "./globals.css";
import MainLayout from "@/components/mainlayout";

export const metadata: Metadata = {
  title: "UrFocusMate",
  description: "Your Personal Study Companion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}