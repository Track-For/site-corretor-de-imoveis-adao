import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { AnalyticsEvents } from "@/components/analytics/analytics-events";
import { CookieConsent } from "@/components/analytics/cookie-consent";
import {
  GoogleTagManagerHead,
  GoogleTagManagerNoScript,
  isTrackingEnabled,
} from "@/components/analytics/google-tag-manager";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { broker } from "@/lib/config/broker";
import { isPreview, site, siteUrl } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: `%s | ${broker.displayName}` },
  description: site.description,
  robots: isPreview ? { index: false, follow: false } : undefined,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  icons: {
    icon: "/images/Logo_Adão-removebg-preview.png",
    apple: "/images/Logo_Adão-removebg-preview.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.language} data-scroll-behavior="smooth">
      <head>
        <GoogleTagManagerHead />
      </head>
      <body className={manrope.variable}>
        <GoogleTagManagerNoScript />
        <a href="#conteudo" className="skip-link">
          Ir para o conteúdo
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppFab />
        <AnalyticsEvents />
        {isTrackingEnabled && <CookieConsent />}
      </body>
    </html>
  );
}
