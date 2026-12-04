import type { Metadata } from "next";
import { Reveal, StaggerContainer, RevealItem, SectionHeading } from "@/components/ui";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Studies | Real Business Impact by Orizo Technologies",
  description:
    "Explore how Orizo Technologies helped enterprises, SMBs, and EdTech companies transform with custom software. Real projects, real results.",
};

const cases = [
  {
    id: "retailedge",
    tag: "Enterprise · Retail",
    title: "RetailEdge India — End-to-End Operations Platform",
    challenge:
      "A 600-store retail chain was running inventory, HR, and finance across 7 siloed legacy tools. Manual reconciliation took 3 weeks per quarter.",
    solution:
      "Orizo designed and built a unified micro-services platform integrating inventory, POS, HR, and finance with real-time dashboards and automated reporting.",
    results: [
      { metric: "40%", label: "reduction in operational overhead" },
      { metric: "3 weeks → 4 hrs", label: "quarterly reconciliation time" },
      { metric: "99.95%", label: "platform uptime across 600 stores" },
    ],
    tech: ["Next.js", "Node.js", "PostgreSQL", "Redis", "AWS EKS"],
  },
  {
    id: "proskill",
    tag: "EdTech · Skills Training",
    title: "ProSkill Academy — Scalable LMS Platform",
    challenge:
      "A corporate training company needed to migrate from spreadsheet-based course tracking to a full LMS that could handle 20,000+ concurrent learners.",
    solution:
      "Orizo built a white-label LMS with live class infrastructure, adaptive assessments, gamification, certificates, and a mobile-first learner app.",
    results: [
      { metric: "3x", label: "increase in learner engagement" },
      { metric: "20,000+", label: "concurrent learners supported" },
      { metric: "92%", label: "course completion rate" },
    ],
    tech: ["React", "React Native", "Django", "WebRTC", "GCP"],
  },
  {
    id: "logifreight",
    tag: "Enterprise · Logistics",
    title: "LogiFreight Ltd. — Cloud Infrastructure Migration",
    challenge:
      "Mission-critical freight management software was running on aging on-premise servers causing frequent outages and blocking scaling.",
    solution:
      "Full cloud migration to AWS with containerised microservices, auto-scaling, CI/CD pipelines and 24x7 monitoring. Zero-downtime migration strategy.",
    results: [
      { metric: "99.98%", label: "platform uptime post-migration" },
      { metric: "60%", label: "infrastructure cost reduction" },
      { metric: "0", label: "hours of unplanned downtime in 12 months" },
    ],
    tech: ["AWS ECS", "Terraform", "Docker", "GitHub Actions", "Datadog"],
  },
  {
    id: "craftbazaar",
    tag: "SMB · E-Commerce",
    title: "CraftBazaar — D2C E-Commerce Platform",
    challenge:
      "An artisan marketplace with 3,000 sellers needed to replace its off-the-shelf solution with a custom platform that handled regional payments and COD.",
    solution:
      "Orizo built a custom multi-vendor platform with seller dashboards, regional payment gateway integrations, logistics tracking, and an AI-powered recommendation engine.",
    results: [
      { metric: "2.4x", label: "GMV growth in first 6 months" },
      { metric: "3,000+", label: "sellers onboarded" },
      { metric: "35%", label: "increase in average order value via AI recommendations" },
    ],
    tech: ["Next.js", "Prisma", "PostgreSQL", "Razorpay", "Vercel"],
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-orange-50 px-6 pb-16 pt-32 grid-overlay">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-hero-gradient opacity-70" />
        <div className="relative mx-auto max-w-3xl text-center">
          <Reveal variant="fade-down">
            <span className="inline-block rounded-full border border-orange-300 bg-orange-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-600">
              Case Studies
            </span>
          </Reveal>
          <Reveal delay={0.15} variant="fade-up">
            <h1 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Real Projects.{" "}
              <span className="text-gradient">Measurable Results.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.25} variant="fade-up">
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              We let the work speak. Explore how Orizo has helped enterprises,
              growing businesses, and EdTech companies achieve transformational outcomes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Case cards */}
      <section className="px-6 py-20" aria-label="Case studies">
        <div className="mx-auto max-w-6xl space-y-14">
          {cases.map((c, idx) => (
            <Reveal key={c.id} variant={idx % 2 === 0 ? "fade-left" : "fade-right"} delay={0.05}>
              <article id={c.id} className="glass rounded-3xl p-8 md:p-12">
                <Reveal variant="fade-down" delay={0.1}>
                  <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600">
                    {c.tag}
                  </span>
                </Reveal>
                <Reveal variant="fade-up" delay={0.15}>
                  <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                    {c.title}
                  </h2>
                </Reveal>

                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  <Reveal variant="fade-left" delay={0.2}>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-orange-600">The Challenge</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.challenge}</p>
                      <h3 className="mt-6 text-xs font-semibold uppercase tracking-widest text-orange-600">Our Solution</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.solution}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {c.tech.map((t) => (
                          <span key={t} className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{t}</span>
                        ))}
                      </div>
                    </div>
                  </Reveal>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-orange-600">Results</h3>
                    <StaggerContainer staggerDelay={0.12} variant="scale-in" style={{ marginTop: 16 }}>
                      {c.results.map((r) => (
                        <RevealItem key={r.label}>
                          <div className="flex items-center gap-4 py-2">
                            <span className="font-display text-2xl font-bold text-gradient whitespace-nowrap">{r.metric}</span>
                            <span className="text-sm text-slate-600">{r.label}</span>
                          </div>
                        </RevealItem>
                      ))}
                    </StaggerContainer>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 px-6 py-20">
        <Reveal variant="scale-up">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Your success story starts here
            </h2>
            <p className="mt-4 text-slate-600">
              Tell us your challenge and we&apos;ll show you how Orizo can deliver
              the same level of impact for your business.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-10 py-3 font-semibold text-white transition-transform hover:scale-105"
              style={{ boxShadow: "0 4px 16px rgba(249,115,22,0.35)" }}
            >
              Start Your Project
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
