import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business Management System",
  description: "A secure operations platform for retail teams.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
