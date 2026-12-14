"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  GYG_CONSENT_EVENT,
  GYG_PARTNER_ID,
  gygAllowed,
  loadGygScript,
} from "@/lib/consent";

type GetYourGuideWidgetProps = {
  campaign?: string;
  numberOfItems?: number;
  /** Show the component's own heading (off where the page has its own). */
  showHeading?: boolean;
};

const GYG_LOCALES: Record<string, string> = {
  en: "en-US",
  it: "it-IT",
  de: "de-DE",
  es: "es-ES",
  fr: "fr-FR",
};

/**
 * GetYourGuide activities widget. The widget (iframe + GetYourGuide script)
 * is loaded only after the visitor has consented in the cookie message.
 * Until then a plain partner link is shown instead, which sets nothing.
 */
export default function GetYourGuideWidget({
  campaign = "visit_uffizi_widget",
  numberOfItems = 4,
  showHeading = true,
}: GetYourGuideWidgetProps) {
  const t = useTranslations("gyg");
  const locale = useLocale();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const update = () => setAllowed(gygAllowed());
    update();
    window.addEventListener(GYG_CONSENT_EVENT, update);
    return () => window.removeEventListener(GYG_CONSENT_EVENT, update);
  }, []);

  // When the widget appears after the GetYourGuide script already ran
  // (e.g. client-side navigation), load the script again so it renders.
  useEffect(() => {
    if (allowed) loadGygScript();
  }, [allowed]);

  const partnerLink = `https://www.getyourguide.com/florence-l32/?partner_id=${GYG_PARTNER_ID}&utm_medium=online_publisher&cmp=${encodeURIComponent(campaign)}`;

  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-12">
      <div className="rounded-lg border border-gold/20 bg-white p-6 shadow-sm">
        {showHeading && (
          <h2 className="mb-4 text-center text-2xl font-bold text-navy">
            {t("heading")}
          </h2>
        )}
        {allowed ? (
          <div
            data-gyg-href="https://widget.getyourguide.com/default/activities.frame"
            data-gyg-locale-code={GYG_LOCALES[locale] ?? "en-US"}
            data-gyg-widget="activities"
            data-gyg-number-of-items={numberOfItems}
            data-gyg-cmp={campaign}
            data-gyg-partner-id={GYG_PARTNER_ID}
            data-gyg-tour-ids="914317,1142368,1151106,1170306"
          >
            <span>
              Powered by{" "}
              <a
                target="_blank"
                rel="sponsored nofollow noopener"
                href={partnerLink}
              >
                GetYourGuide
              </a>
            </span>
          </div>
        ) : (
          <div className="text-center">
            <p className="mb-4 text-sm text-charcoal/70">{t("placeholder")}</p>
            <a
              href={partnerLink}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="inline-block rounded-lg bg-burgundy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-burgundy/90"
            >
              {t("linkLabel")}
            </a>
            <p className="mt-3 text-xs text-charcoal/50">{t("disclosure")}</p>
          </div>
        )}
      </div>
    </section>
  );
}
