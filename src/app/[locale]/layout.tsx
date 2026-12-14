import type { Metadata } from "next";
import Script from "next/script";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ConsentManager from "@/components/gdpr/ConsentManager";
import { inter, playfairDisplay } from "@/fonts";
import { CONSENT_DEFAULTS_SCRIPT } from "@/lib/consent";
import "../globals.css";

export const metadata: Metadata = {
  title: "Visit Uffizi Gallery | Florence, Italy",
  description:
    "Plan your visit to the Uffizi Gallery in Florence. Tickets, tours, opening hours, and expert guides.",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

  return (
    <html lang={locale} className={`${inter.variable} ${playfairDisplay.variable}`}>
      <head>
        {/* Favicon */}
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/favicon.png" />

        {/* Google Search Console verification */}
        {gscVerification && (
          <meta
            name="google-site-verification"
            content={gscVerification}
          />
        )}

        {/* Consent defaults: every Google consent signal starts as "denied"
            before any Google script runs. Google Analytics and GetYourGuide
            are loaded later by <ConsentManager /> only after consent. */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-cream font-body text-charcoal antialiased">
        <NextIntlClientProvider>
          <Header />
          <main>{children}</main>
          <Footer locale={locale} />
          <ConsentManager />
        </NextIntlClientProvider>

        {/* Google AdSense. This script also loads Google's certified consent
            message (AdSense → Privacy & messaging → European regulations),
            which collects consent through the IAB TCF before personalised
            ads or ad cookies are used. */}
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5190790382711375"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
