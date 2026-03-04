import Link from "next/link";

// Root-level 404 — redirects are handled by middleware so this is a fallback
export default function NotFound() {
  return (
    <html>
      <body>
        <div style={{ textAlign: "center", padding: "4rem 1rem", fontFamily: "sans-serif" }}>
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🐸</div>
          <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Page not found</h1>
          <p style={{ color: "#666", marginBottom: "2rem" }}>
            This frog has jumped elsewhere…
          </p>
          <Link href="/fr" style={{ color: "#5C7A3E" }}>
            Go home
          </Link>
        </div>
      </body>
    </html>
  );
}
