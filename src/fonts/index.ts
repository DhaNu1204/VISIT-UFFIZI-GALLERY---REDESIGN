import localFont from "next/font/local";

// Self-hosted fonts (SIL Open Font License 1.1, see LICENSE-*.txt in this folder).
// Variable WOFF2 files, Latin subset, from the Fontsource packages. Nothing is
// requested from Google's servers at build time or in the visitor's browser.
export const inter = localFont({
  src: "./inter-latin-wght.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

export const playfairDisplay = localFont({
  src: "./playfair-display-latin-wght.woff2",
  weight: "700 800",
  style: "normal",
  display: "swap",
  variable: "--font-playfair",
});
