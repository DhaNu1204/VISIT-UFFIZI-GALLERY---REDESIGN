/**
 * rel attribute for booking links.
 * Partner (affiliate) links get "sponsored nofollow". The ticket checkout of
 * Florence With Locals S.r.l. (Bokun) is not an affiliate link.
 */
const PARTNER_HOSTS = ["getyourguide.", "tiqets.", "viator."];

export function bookingRel(href: string): string {
  const isPartner = PARTNER_HOSTS.some((h) => href.includes(h));
  return isPartner ? "sponsored nofollow noopener" : "noopener";
}

/** Small-group Uffizi guided tour sold by Florence With Locals S.r.l. (Bokun 1324950). */
const GUIDED_TOUR_URL =
  "https://widgets.bokun.io/online-sales/b3f14469-0594-44c7-909d-81e89e845a68/experience/1324950";

/** The Bokun checkout is translated into Italian and Spanish; other locales get the default. */
export function guidedTourLink(locale: string): string {
  return locale === "it" || locale === "es" ? `${GUIDED_TOUR_URL}?lang=${locale}` : GUIDED_TOUR_URL;
}

/** Lowest adult price at checkout (checked 15 Dec 2026). Update here if it changes in Bokun. */
export function guidedTourPrice(locale: string): string {
  return locale === "en" ? "54.26" : "54,26";
}
