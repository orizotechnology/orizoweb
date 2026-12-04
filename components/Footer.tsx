import Link from "next/link";

const services = [
  { name: "Custom Software Development", href: "/services#enterprise" },
  { name: "Enterprise Solutions", href: "/services#enterprise" },
  { name: "SMB Digital Solutions", href: "/services#smb" },
  { name: "EdTech Platforms", href: "/services#edtech" },
  { name: "Cloud & DevOps", href: "/services#cloud" },
  { name: "AI & Data Analytics", href: "/services#ai" },
];

const company = [
  { name: "About Us", href: "/about" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Contact", href: "/contact" },
  { name: "Get a Quote", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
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
                  boxShadow: "0 3px 10px rgba(249,115,22,0.3)",
                  fontFamily: "var(--font-space, 'Space Grotesk', sans-serif)",
                }}
              >
                OT
              </div>
              <span className="font-display text-lg font-bold">
                <span style={{ color: "#F97316" }}>Orizo</span>
                <span style={{ color: "#0F172A" }}> Technologies</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Business-oriented technology solutions for large and small scale
              enterprises, and next-generation EdTech platforms.
            </p>
            {/* Social links */}
            <div className="mt-5 flex gap-3">
              {["LinkedIn", "Twitter", "GitHub"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-orange-400 hover:text-orange-600"
                >
                  <span className="text-xs font-bold">{s[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.name}>
                  <Link
                    href={s.href}
                    className="text-sm text-slate-500 transition-colors hover:text-orange-600"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {company.map((c) => (
                <li key={c.name}>
                  <Link
                    href={c.href}
                    className="text-sm text-slate-500 transition-colors hover:text-orange-600"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:hello@orizotechnologies.com"
                  className="text-slate-500 hover:text-orange-600"
                >
                  hello@orizotechnologies.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+910000000000"
                  className="text-slate-500 hover:text-orange-600"
                >
                  +91 00000 00000
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2 text-sm font-semibold text-white"
              style={{ boxShadow: "0 3px 12px rgba(249,115,22,0.3)" }}
            >
              Get a Quote
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-400 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Orizo Technologies. All rights reserved.</p>
          <p>Powered by innovation. Built with Next.js &amp; Three.js.</p>
        </div>
      </div>
    </footer>
  );
}
