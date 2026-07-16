// app/layout.tsx
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wanderlust — Stories from the road",
  description: "A tiny travel magazine built in Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="logo">Wanderlust</Link>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/articles/fjords-of-norway">Norway</Link>
            <Link href="/articles/streets-of-lisbon">Lisbon</Link>
            <Link href="/dashboard">My Trips</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p>Wanderlust · built with Next.js · {new Date().getFullYear()}</p>
        </footer>
      </body>
    </html>
  );
}