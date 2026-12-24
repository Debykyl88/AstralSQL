import type { Metadata } from "next";
import "./globals.css";
import "./identity.css";
export const metadata: Metadata = {
  title: "Astral SQL — Your data. A clearer universe.",
  description:
    "Local-first SQL for power users. A Rust-powered desktop database client with direct PostgreSQL, MySQL, MariaDB, and SQLite connections.",
  icons: { icon: "/favicon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="preload"
          href="/fonts/inter-latin-400-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/inter-latin-600-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
