import Link from "next/link";
import { inter, playfairDisplay } from "@/fonts";

export default function NotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <head>
        <meta name="robots" content="noindex" />
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "#faf8f5",
          color: "#2d2d2d",
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <p
            style={{
              fontSize: "0.875rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#d4a853",
              marginBottom: "1rem",
            }}
          >
            Page Not Found
          </p>
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: 700,
              color: "#1a1a2e",
              fontFamily: "var(--font-playfair), Georgia, serif",
              marginBottom: "1rem",
            }}
          >
            404
          </h1>
          <p
            style={{
              fontSize: "1.125rem",
              color: "#2d2d2d",
              opacity: 0.7,
              maxWidth: "440px",
              lineHeight: 1.6,
              marginBottom: "2rem",
            }}
          >
            This room doesn&apos;t exist in our gallery. Perhaps one of these
            corridors will lead you to what you&apos;re looking for.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/en/"
              style={{
                display: "inline-block",
                padding: "0.75rem 2rem",
                background: "#6b2737",
                color: "white",
                borderRadius: "0.5rem",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.875rem",
              }}
            >
              Visit Homepage
            </Link>
            <Link
              href="/en/tickets/"
              style={{
                display: "inline-block",
                padding: "0.75rem 2rem",
                border: "2px solid #d4a853",
                color: "#1a1a2e",
                borderRadius: "0.5rem",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.875rem",
              }}
            >
              Book Tickets
            </Link>
          </div>
        </div>
        <footer
          style={{
            maxWidth: "720px",
            padding: "1.5rem 1rem 2rem",
            fontSize: "0.7rem",
            lineHeight: 1.6,
            color: "#2d2d2d",
            opacity: 0.6,
            textAlign: "center",
          }}
        >
          <p style={{ margin: "0 0 0.5rem" }}>
            Visit Uffizi is an independent information website. It is NOT the
            official website of the Uffizi Galleries or of their ticket office
            (b-ticket.com/uffizi).
          </p>
          <p style={{ margin: 0 }}>
            <Link href="/en/privacy/" style={{ color: "inherit" }}>
              Privacy Policy
            </Link>
            {" · "}
            <Link href="/en/cookies/" style={{ color: "inherit" }}>
              Cookie Policy
            </Link>
            {" · "}
            <Link href="/en/terms/" style={{ color: "inherit" }}>
              Terms
            </Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
