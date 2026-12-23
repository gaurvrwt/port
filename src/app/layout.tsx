import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { siteDescription, siteTitle, siteUrl } from "@/lib/seo";
import "./globals.css";

const geist = localFont({ src: "../../public/fonts/geist-latin.woff2", variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s | Gaurav Singh Rawat" },
  description: siteDescription,
  openGraph: { title: siteTitle, description: siteDescription, type: "website", url: siteUrl, images: [{ url: "/images/og-image.svg", width: 1200, height: 630, alt: siteTitle }] },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription, images: ["/images/og-image.svg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en" className={geist.variable}><body className="flex min-h-screen flex-col"><Header /><main className="flex-1">{children}</main><Footer /></body></html>;
}
