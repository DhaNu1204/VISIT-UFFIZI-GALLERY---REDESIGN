/* eslint-disable @typescript-eslint/no-explicit-any -- Google CMP (googlefc) and IAB TCF (__tcfapi) globals are untyped */
/**
 * Consent handling for visituffizi.com.
 *
 * The consent banner is Google's own CMP ("European regulations message" in
 * AdSense → Privacy & messaging). It is a Google-certified CMP integrated with
 * the IAB TCF and is loaded by the AdSense script. This module only READS the
 * visitor's choice and loads optional services after consent:
 *
 *  - Google Analytics 4: loaded only when the CMP reports analytics_storage =
 *    GRANTED (requires "Enable consent mode for analytics purposes" in the
 *    AdSense European regulations message settings).
 *  - Microsoft Clarity: same rule as Google Analytics (analytics consent).
 *    After loading, Clarity is told the choice with its Consent API v2
 *    (analytics_Storage granted, ad_Storage always denied: the site does not
 *    use Microsoft Advertising). On withdrawal it is told "denied" and its
 *    first-party cookies are deleted.
 *  - GetYourGuide widgets/script: loaded only when the visitor has given
 *    publisher consent for TCF purpose 1 (store and/or access information on a
 *    device). Requires the message to ask consent "for the use of data by your
 *    site" with purpose 1 enabled.
 *
 * Until the CMP answers (or if it never loads, e.g. message not yet published
 * or blocked), nothing optional is loaded.
 */

/**
 * Visitors outside the EEA/UK/Switzerland do not see Google's message, so the
 * CMP reports NOT_APPLICABLE for them. The site is run from Italy (EU law
 * applies), so the privacy-first default is to treat those visitors
 * like visitors who have not consented. Set to true only after a decision by
 * the site owner.
 */
export const ALLOW_WHEN_CMP_NOT_APPLICABLE = false;

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
/** Microsoft Clarity project for visituffizi.com. Loaded only with analytics consent. */
export const CLARITY_PROJECT_ID = "zt4w1pzge3";
export const GYG_PARTNER_ID = "Z35Q282";
export const GYG_SCRIPT_SRC =
  "https://widget.getyourguide.com/dist/pa.umd.production.min.js";
export const GYG_CONSENT_EVENT = "vu:gyg-consent";

/** Runs in <head> before any Google tag: every consent signal starts denied. */
export const CONSENT_DEFAULTS_SCRIPT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});window.googlefc=window.googlefc||{};window.googlefc.callbackQueue=window.googlefc.callbackQueue||[];`;

type VUWindow = Window & {
  googlefc?: any;
  __tcfapi?: (...args: any[]) => void;
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: any;
  __vuAnalyticsOn?: boolean;
  __vuGygAllowed?: boolean;
};

export function getWindow(): VUWindow | null {
  return typeof window === "undefined" ? null : (window as VUWindow);
}

export function analyticsEnabled(): boolean {
  return !!getWindow()?.__vuAnalyticsOn;
}

export function gygAllowed(): boolean {
  return !!getWindow()?.__vuGygAllowed;
}

function appendScript(src: string, attrs: Record<string, string> = {}) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
  document.head.appendChild(s);
}

/** (Re)loads the GetYourGuide script so it renders any widget now on the page. */
export function loadGygScript() {
  if (!gygAllowed()) return;
  appendScript(GYG_SCRIPT_SRC, { "data-gyg-partner-id": GYG_PARTNER_ID });
}

function loadClarity(w: VUWindow) {
  w.clarity =
    w.clarity ||
    function (...args: unknown[]) {
      (w.clarity.q = w.clarity.q || []).push(args);
    };
  appendScript(`https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`);
  w.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
}

function deleteAnalyticsCookies() {
  const host = location.hostname;
  document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter(
      (n) =>
        n === "_ga" || n.startsWith("_ga_") || n === "_clck" || n === "_clsk"
    )
    .forEach((n) => {
      for (const d of ["", host, "." + host]) {
        document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/;${d ? ` domain=${d};` : ""}`;
      }
    });
}

/**
 * When a visitor makes or changes a choice, Google's CMP sends the TCF event
 * "useractioncomplete" about 10-30 ms BEFORE it updates the values returned by
 * getGoogleConsentModeValues() (measured on the live site, 23 Dec 2026).
 * Reading them once at the event returns the previous choice, so they are read
 * again at these delays (ms). Evaluating twice with the same value does nothing.
 */
const RECHECK_DELAYS = [50, 200, 1000, 3000];

let started = false;
let reloading = false;

function reloadOnce() {
  if (reloading) return;
  reloading = true;
  location.reload();
}

/** Called once, client-side, from <ConsentManager />. */
export function startConsentHandling() {
  const w = getWindow();
  if (!w || started) return;
  started = true;

  w.googlefc = w.googlefc || {};
  w.googlefc.callbackQueue = w.googlefc.callbackQueue || [];

  let analyticsLoaded = false;

  const evaluateAnalytics = () => {
    let allowed = false;
    try {
      const fc = w.googlefc;
      const E = fc.ConsentModePurposeStatusEnum;
      const status = fc.getGoogleConsentModeValues()
        .analyticsStoragePurposeConsentStatus;
      // The live CMP names these CONSENT_MODE_PURPOSE_STATUS_*; Google's
      // reference also lists the short names. The fallbacks are the documented
      // numeric values. Comparing with a missing name would never match.
      const granted =
        E?.CONSENT_MODE_PURPOSE_STATUS_GRANTED ?? E?.GRANTED ?? 1;
      const notApplicable =
        E?.CONSENT_MODE_PURPOSE_STATUS_NOT_APPLICABLE ?? E?.NOT_APPLICABLE ?? 3;
      allowed =
        status === granted ||
        (ALLOW_WHEN_CMP_NOT_APPLICABLE && status === notApplicable);
    } catch {
      allowed = false;
    }

    if (allowed && !analyticsLoaded) {
      analyticsLoaded = true;
      w.__vuAnalyticsOn = true;
      if (GA_MEASUREMENT_ID) {
        appendScript(
          `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
        );
        w.gtag?.("consent", "update", { analytics_storage: "granted" });
        w.gtag?.("js", new Date());
        w.gtag?.("config", GA_MEASUREMENT_ID);
      }
      loadClarity(w);
    } else if (!allowed && analyticsLoaded) {
      // Consent withdrawn: stop Analytics and Clarity and remove their cookies.
      w.__vuAnalyticsOn = false;
      w.gtag?.("consent", "update", { analytics_storage: "denied" });
      w.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
      deleteAnalyticsCookies();
      reloadOnce();
    } else if (!allowed) {
      // No consent and nothing loaded: remove analytics cookies left over from
      // an earlier visit (e.g. consent withdrawn before this was handled).
      deleteAnalyticsCookies();
    }
  };

  const evaluateGyg = (tcData: any) => {
    const allowed =
      tcData?.gdprApplies === false
        ? ALLOW_WHEN_CMP_NOT_APPLICABLE
        : !!tcData?.publisher?.consents?.["1"];
    const changed = allowed !== !!w.__vuGygAllowed;
    w.__vuGygAllowed = allowed;
    if (allowed && changed) loadGygScript();
    if (!allowed && changed) reloadOnce(); // withdrawn: drop loaded widgets
    window.dispatchEvent(new CustomEvent(GYG_CONSENT_EVENT));
  };

  w.googlefc.callbackQueue.push({
    CONSENT_MODE_DATA_READY: evaluateAnalytics,
  });

  w.googlefc.callbackQueue.push({
    CONSENT_API_READY: () => {
      w.__tcfapi?.("addEventListener", 2, (tcData: any, success: boolean) => {
        if (!success) return;
        if (
          tcData.eventStatus !== "tcloaded" &&
          tcData.eventStatus !== "useractioncomplete"
        )
          return;
        evaluateGyg(tcData);
        // Re-read consent mode values after a new choice (e.g. withdrawal).
        if (tcData.eventStatus === "useractioncomplete") {
          RECHECK_DELAYS.forEach((ms) => setTimeout(evaluateAnalytics, ms));
        }
      });
    },
  });
}

/** Re-opens Google's consent message so visitors can change or withdraw consent. */
export function openConsentSettings() {
  const w = getWindow();
  w?.googlefc?.showRevocationMessage?.();
}
