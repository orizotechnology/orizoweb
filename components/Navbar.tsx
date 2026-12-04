"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-6 py-3 transition-shadow ${
          scrolled
            ? "bg-white/95 shadow-lg shadow-slate-200/60 backdrop-blur"
            : "bg-white/80 backdrop-blur"
        } border border-slate-200/80`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5" aria-label="Orizo Technologies home">
          {/* OT badge */}
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "linear-gradient(135deg, #F97316, #EA580C)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 15,
              color: "#fff",
              letterSpacing: "-0.03em",
              flexShrink: 0,
              boxShadow: "0 3px 10px rgba(249,115,22,0.35)",
              fontFamily: "var(--font-space, 'Space Grotesk', sans-serif)",
            }}
          >
            OT
          </div>
          <span className="font-display text-lg font-bold tracking-tight">
            <span style={{ color: "#F97316" }}>Orizo</span>
            <span style={{ color: "#0F172A" }}> Technologies</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${
                  pathname === l.href ? "text-orange-600 font-semibold" : "text-slate-600"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2 text-sm font-semibold text-white transition-transform hover:scale-105"
              style={{ boxShadow: "0 3px 12px rgba(249,115,22,0.35)" }}
            >
              Get a Quote
            </Link>
          </li>
        </ul>

        {/* Mobile burger */}
        <button
          className="text-slate-800 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {open ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="mx-0 mt-2 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block text-sm font-medium ${
                    pathname === l.href ? "text-orange-600 font-semibold" : "text-slate-700"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2 text-center text-sm font-semibold text-white"
                style={{ boxShadow: "0 3px 10px rgba(249,115,22,0.3)" }}
              >
                Get a Quote
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
