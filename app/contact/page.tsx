import type { Metadata } from "next";
import { Reveal } from "@/components/ui";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Get a Free Consultation",
  description:
    "Contact Orizo Technologies for a free consultation on custom software, enterprise digital transformation, SMB solutions or EdTech platform development.",
};

const contactDetails = [
  { label: "Email",        value: "hello@orizotechnologies.com", href: "mailto:hello@orizotechnologies.com", icon: "✉️" },
  { label: "Phone",        value: "+91 00000 00000",             href: "tel:+910000000000",                 icon: "📞" },
  { label: "Office Hours", value: "Mon–Sat, 9:00 AM – 7:00 PM IST",                                        icon: "🕒" },
];

export default function ContactPage() {
  return (
    <section
      className="relative overflow-hidden bg-orange-50 px-6 pb-24 pt-32 min-h-screen"
      style={{
        backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.055) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Soft hero gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(249,115,22,0.1), transparent)" }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-2">

          {/* ── Left: info ── */}
          <div>
            <Reveal variant="fade-down">
              <span className="inline-block rounded-full border border-orange-300 bg-orange-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-600">
                Contact Us
              </span>
            </Reveal>

            <Reveal variant="fade-left" delay={0.1}>
              <h1 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
                Let&apos;s Build Something{" "}
                <span className="text-gradient">Great Together</span>
              </h1>
            </Reveal>

            <Reveal variant="fade-up" delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Whether you&apos;re an enterprise leader planning a transformation,
                a growing SMB ready to digitise, or an educator with a vision — our
                team is ready to listen first, then build.
              </p>
            </Reveal>

            <div className="mt-10 space-y-4">
              {contactDetails.map((c, i) => (
                <Reveal key={c.label} variant="fade-left" delay={0.25 + i * 0.1}>
                  <div className="glass flex items-center gap-4 rounded-xl px-5 py-4">
                    <span className="text-xl" role="img" aria-label={c.label}>{c.icon}</span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-500">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} className="text-sm font-semibold text-slate-900 hover:text-orange-600 transition-colors">
                          {c.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-slate-900">{c.value}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal variant="scale-up" delay={0.55}>
              <div className="mt-8 rounded-2xl border border-orange-200 bg-orange-50 p-5">
                <p className="text-sm text-slate-700">
                  <strong className="text-orange-600">Free consultation:</strong>{" "}
                  every new project starts with a no-obligation discovery call.
                  We&apos;ll review your goals and give you an honest technical
                  roadmap — even if you don&apos;t end up working with us.
                </p>
              </div>
            </Reveal>
          </div>

          {/* ── Right: form ── */}
          <Reveal variant="fade-right" delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
