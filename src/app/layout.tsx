import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { site } from "@/lib/site";
import "./globals.css";
export const metadata: Metadata = { title: { default: site.name, template: `%s | ${site.name}` }, description: site.description, robots: { index: false, follow: false } };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><a className="skip-link" href="#content">Skip to content</a><SiteHeader/><main id="content">{children}</main><SiteFooter/></body></html>;
}
