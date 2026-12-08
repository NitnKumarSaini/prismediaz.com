import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import AnalyticsScripts from "@/components/seo/AnalyticsScripts";
import settings from "@/data/settings.json";
import { getOrganizationAndLocalBusinessSchema } from "@/schemas/jsonLd";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || settings.siteUrl).replace(/\/$/, "");
const GSC_TOKEN = process.env.NEXT_PUBLIC_GSC_VERIFICATION || "";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${settings.siteName} | ${settings.tagline}`,
    template: `%s | ${settings.siteName}`,
  },
  description: settings.description,
  manifest: "/site.webmanifest",
  icons: {
    icon: [{ url: "/favicon/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon/icon.svg", type: "image/svg+xml" }],
  },
  ...(GSC_TOKEN ? { verification: { google: GSC_TOKEN } } : {}),
  openGraph: {
    type: "website",
    locale: settings.locale,
    siteName: settings.siteName,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport = {
  themeColor: "#171412",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-cream text-ink antialiased selection:bg-gold/25">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={getOrganizationAndLocalBusinessSchema()} />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
