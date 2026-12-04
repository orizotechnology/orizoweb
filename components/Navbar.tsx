"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/",             label: "Home" },
  { href: "/services",     label: "Services" },
  { href: "/about",        label: "About" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact",      label: "Contact" },
];

export default function Navbar() {
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden,   setHidden]   = useState(false);   // true = navbar slides up out of view

  const lastScrollY  = useRef(0);
  const ticking      = useRef(false);
  const pathname     = usePathname();

  useEffect(() => {
    // Initialise on mount
    lastScrollY.current = window.scrollY;

    function handleScroll() {
      if (ticking.current) return;
      ticking.current = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta    = currentY - lastScrollY.current;

        // ── shadow / background change ──────────────
        setScrolled(currentY > 10);

        // ── show / hide logic ───────────────────────
        // Only trigger hide/show after user has scrolled 80px from top
        if (currentY > 80) {
          if (delta > 6) {
            // Scrolling DOWN → hide navbar
            setHidden(true);
            setOpen(false); // close mobile menu
          } else if (delta < -6) {
            // Scrolling UP → show navbar
            setHidden(false);
          }
        } else {
          // Near the top → always show
          setHidden(false);
        }

        lastScrollY.current = currentY;
        ticking.current     = false;
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── Styles ────────────────────────────────────────────────────────────────
  const headerStyle: React.CSSProperties = {
    position:   "fixed",
    top:        0,
    left:       0,
    right:      0,
    zIndex:     9999,
    padding:    "12px 16px 0",
    // THE key property: translate up to hide, back to 0 to show
    transform:  hidden ? "translateY(-110%)" : "translateY(0)",
    transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    willChange: "transform",
  };

  const navStyle: React.CSSProperties = {
    maxWidth:            1280,
    margin:              "0 auto",
    display:             "flex",
    alignItems:          "center",
    justifyContent:      "space-between",
    padding:             "10px 20px",
    borderRadius:        16,
    background:          scrolled ? "rgba(255,255,255,0.98)" : "rgba(255,255,255,0.90)",
    backdropFilter:      "blur(20px)",
    WebkitBackdropFilter:"blur(20px)",
    border:              "1px solid rgba(0,0,0,0.08)",
    boxShadow:           scrolled
      ? "0 4px 32px rgba(0,0,0,0.10)"
      : "0 2px 12px rgba(0,0,0,0.05)",
    transition:          "background 0.3s, box-shadow 0.3s",
  };

  const linkStyle = (active: boolean): React.CSSProperties => ({
    fontSize:      14,
    fontWeight:    active ? 700 : 500,
    color:         active ? "#EA580C" : "#475569",
    textDecoration:"none",
    letterSpacing: "-0.01em",
    borderBottom:  active ? "2px solid #F97316" : "2px solid transparent",
    paddingBottom: 2,
    transition:    "color 0.2s",
  });

  return (
    <header style={headerStyle}>
      <nav style={navStyle}>

        {/* ── Logo ───────────────────────────────── */}
        <Link
          href="/"
          aria-label="Orizo Technologies home"
          style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none" }}
        >
          <Image
            src="/ot.png"
            alt="Orizo Technologies"
            width={40}
            height={35}
            priority
            style={{ width:40, height:"auto", objectFit:"contain", display:"block" }}
          />
          <span style={{
            fontFamily: "var(--font-space,'Space Grotesk',sans-serif)",
            fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1,
          }}>
            <span style={{ color:"#F97316" }}>Orizo</span>
            <span style={{ color:"#0F172A" }}> Technologies</span>
          </span>
        </Link>

        {/* ── Desktop links ──────────────────────── */}
        <ul style={{ display:"flex", alignItems:"center", gap:28, listStyle:"none", margin:0, padding:0 }}
            className="nav-links-desktop">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} style={linkStyle(pathname === l.href)}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" style={{
              display:"inline-flex", alignItems:"center",
              padding:"10px 22px", borderRadius:100,
              background:"linear-gradient(135deg,#F97316,#EA580C)",
              color:"#fff", fontWeight:700, fontSize:14,
              textDecoration:"none",
              boxShadow:"0 3px 12px rgba(249,115,22,0.35)",
              whiteSpace:"nowrap",
            }}>
              Get a Quote
            </Link>
          </li>
        </ul>

        {/* ── Burger (mobile) ────────────────────── */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="nav-burger"
          style={{ display:"none", background:"none", border:"none", cursor:"pointer", padding:6, color:"#0F172A" }}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            {open
              ? <><line x1="6" y1="18" x2="18" y2="6"/><line x1="6" y1="6" x2="18" y2="18"/></>
              : <><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></>
            }
          </svg>
        </button>
      </nav>

      {/* ── Mobile dropdown ────────────────────────── */}
      {open && (
        <div style={{
          maxWidth:1280, margin:"8px auto 0",
          borderRadius:16, background:"#fff",
          border:"1px solid rgba(0,0,0,0.08)",
          boxShadow:"0 16px 48px rgba(0,0,0,0.10)",
          padding:"12px 16px 16px",
        }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              display:"block", padding:"11px 4px",
              fontSize:15, fontWeight: pathname === l.href ? 700 : 500,
              color: pathname === l.href ? "#EA580C" : "#334155",
              textDecoration:"none",
              borderBottom:"1px solid rgba(0,0,0,0.05)",
            }}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} style={{
            display:"flex", justifyContent:"center",
            marginTop:12, padding:"13px 20px",
            borderRadius:100,
            background:"linear-gradient(135deg,#F97316,#EA580C)",
            color:"#fff", fontWeight:700, fontSize:15,
            textDecoration:"none",
            boxShadow:"0 3px 10px rgba(249,115,22,0.3)",
          }}>
            Get a Quote
          </Link>
        </div>
      )}

      {/* ── Responsive rules ───────────────────────── */}
      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .nav-burger         { display: flex !important; }
        }
        @media (min-width: 769px) {
          .nav-links-desktop { display: flex !important; }
          .nav-burger         { display: none !important; }
        }
      `}</style>
    </header>
  );
}
