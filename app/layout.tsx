import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RHOVELION — Digital Asset Ecosystem",
  description: "RHOVELION wallet and RHOVE token ecosystem.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
