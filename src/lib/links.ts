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
