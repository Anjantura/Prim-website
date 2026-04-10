import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";

import { SiteShell } from "@/components/site-shell";

import "./globals.css";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PRIM",
  description: "A control layer for safer operational systems.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={sans.variable}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
