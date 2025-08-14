
export const metadata = {
  metadataBase: new URL("https://dsrwealth.in"),
  title: "DSR Wealth Advisory – Process-driven wealth partner",
  description: "Goal-mapped, allocation-led portfolios with governance-grade discipline.",
  openGraph: { title: "DSR Wealth Advisory", description: "Goal-mapped, allocation-led portfolios.", url: "https://dsrwealth.in", siteName: "DSR Wealth Advisory", type: "website" },
  icons: { icon: "/logo-dsr.png" }
};
import "./globals.css";
import React from "react";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="bg-white text-neutral-900">{children}</body></html>);
}
