import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, StaggerContainer, RevealItem, SectionHeading, SlideInLine } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services | Custom Software, Enterprise & EdTech Solutions",
  description:
    "Explore Orizo Technologies' full service portfolio: enterprise software, SMB digital transformation, EdTech platform development, AI, cloud, mobile and web apps.",
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Orizo Technologies Services",
  itemListElement: [
    { "@type": "Service", name: "Enterprise Solutions", position: 1 },
    { "@type": "Service", name: "SMB Growth Suite", position: 2 },
    { "@type": "Service", name: "EdTech Platform Development", position: 3 },
    { "@type": "Service", name: "AI & Data Analytics", position: 4 },
    { "@type": "Service", name: "Cloud & DevOps", position: 5 },
    { "@type": "Service", name: "Mobile & Web Application Development", position: 6 },
  ],
};

const services = [
  {
    id: "enterprise",
    icon: "🏢",
    tag: "Large Scale Business",
    title: "Enterprise Solutions",
    description:
      "Full-cycle digital transformation for large organisations. We architect and build scalable, secure platforms that modernise legacy systems, integrate your entire tech stack, and deliver measurable operational efficiency.",
    deliverables: [
      "Custom ERP & CRM development",
      "Legacy system modernisation",
      "Microservices & API architecture",
      "Business process automation",
      "Executive analytics dashboards",
      "Enterprise security & compliance",
    ],
    cta: "Discuss your enterprise project",
  },
  {
    id: "smb",
    icon: "🚀",
    tag: "Small & Medium Business",
    title: "SMB Growth Suite",
    description:
      "Affordable, production-ready digital tools that give small and medium businesses the competitive edge of enterprise technology — without the enterprise price tag.",
    deliverables: [
      "Custom web & mobile applications",
      "E-commerce & payment integration",
      "CRM & customer management",
      "POS and inventory systems",
      "Business website & landing pages",
      "Cloud migration & managed hosting",
    ],
    cta: "Grow your SMB with Orizo",
  },
  {
    id: "edtech",
    icon: "🎓",
    tag: "Education Technology",
    title: "EdTech Platform Development",
    description:
      "We build end-to-end educational platforms — from B2C learning apps to white-label enterprise training solutions. Our EdTech expertise spans LMS, adaptive assessments, live classes, gamification and certification engines.",
    deliverables: [
      "Learning Management Systems (LMS)",
      "Live virtual classroom infrastructure",
      "Adaptive quiz & assessment engines",
      "Gamified learning modules",
      "Mobile learning apps (iOS & Android)",
      "AI-powered personalised learning paths",
    ],
    cta: "Build your EdTech platform",
  },
  {
    id: "ai",
    icon: "🤖",
    tag: "Intelligence & Automation",
    title: "AI & Data Analytics",
    description:
      "Transform raw business data into strategic competitive advantage. Our AI and data team builds predictive models, NLP pipelines, recommendation engines and BI dashboards that drive real decisions.",
    deliverables: [
      "Machine learning model development",
      "Predictive analytics & forecasting",
      "Natural language processing (NLP)",
      "Recommendation & personalisation engines",
      "Real-time BI dashboards",
      "AI process automation (RPA + AI)",
    ],
    cta: "Unlock AI for your business",
  },
  {
    id: "cloud",
    icon: "☁️",
    tag: "Infrastructure & Operations",
    title: "Cloud & DevOps",
    description:
      "Design, migrate, and operate your infrastructure on AWS, GCP or Azure. We engineer for security, cost-efficiency, and zero-downtime — so you can focus on the product, not the pipes.",
    deliverables: [
      "Cloud architecture & migration (AWS / GCP / Azure)",
      "Docker & Kubernetes orchestration",
      "CI/CD pipeline design & automation",
      "Infrastructure as Code (Terraform)",
      "24×7 managed operations & monitoring",
      "Cost optimisation & FinOps",
    ],
    cta: "Modernise your infrastructure",
  },
  {
    id: "mobile",
    icon: "📱",
    tag: "Product Engineering",
    title: "Mobile & Web App Development",
    description:
      "Premium, performant applications across web and mobile. We use React, Next.js, React Native and Flutter to deliver pixel-perfect, accessible experiences backed by solid, maintainable engineering.",
    deliverables: [
      "React / Next.js web applications",
      "React Native & Flutter mobile apps",
      "RESTful & GraphQL API design",
      "Headless CMS integration",
      "Third-party & payment API integration",
      "Performance, SEO & accessibility audits",
    ],
    cta: "Build your next product",
  },
];

const steps = [
  { n: "01", t: "Discovery", b: "Deep-dive into your goals, users, and constraints. We challenge assumptions before writing a spec." },
  { n: "02", t: "Design & Spec", b: "Architecture, UX wireframes, tech stack selection, and a detailed project plan with milestones." },
  { n: "03", t: "Build", b: "Agile sprints. Daily standups. Live staging previews every two weeks so you are never in the dark." },
  { n: "04", t: "QA & Launch", b: "Automated and manual testing, performance audits, security review, and a smooth production deployment." },
  { n: "05", t: "Support & Scale", b: "Ongoing monitoring, feature development, and infrastructure scaling as your user base grows." },
];

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Page header */}
      <section className="relative overflow-hidden bg-orange-50 px-6 pb-16 pt-32 grid-overlay">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-hero-gradient opacity-70" />
        <div className="relative mx-auto max-w-3xl text-center">
          <Reveal variant="fade-down">
            <span className="inline-block rounded-full border border-orange-300 bg-orange-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-600">
              Our Services
            </span>
          </Reveal>
          <Reveal delay={0.15} variant="fade-up">
            <h1 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Technology Solutions for{" "}
              <span className="text-gradient">Every Business Need</span>
            </h1>
          </Reveal>
          <Reveal delay={0.25} variant="fade-up">
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              From enterprise digital transformation to SMB growth tools and EdTech
              platforms — we pair technical depth with business understanding to deliver
              outcomes that actually matter.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Service cards — alternate left/right */}
      <section className="px-6 py-20" aria-label="Service list">
        <div className="mx-auto max-w-6xl space-y-14">
          {services.map((s, idx) => (
            <Reveal key={s.id} variant={idx % 2 === 0 ? "fade-left" : "fade-right"} delay={0.05}>
              <article
                id={s.id}
                className="glass grid gap-10 rounded-3xl p-8 md:grid-cols-2 md:p-12"
              >
                <div>
                  <Reveal variant="fade-down" delay={0.1}>
                    <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600">
                      {s.tag}
                    </span>
                  </Reveal>
                  <Reveal variant="fade-up" delay={0.15}>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="text-4xl" role="img" aria-label={s.title}>{s.icon}</span>
                      <h2 className="font-display text-2xl font-bold text-slate-900">{s.title}</h2>
                    </div>
                  </Reveal>
                  <Reveal variant="fade-up" delay={0.2}>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">{s.description}</p>
                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
                      style={{ boxShadow: "0 4px 14px rgba(249,115,22,0.35)" }}
                    >
                      {s.cta} &rarr;
                    </Link>
                  </Reveal>
                </div>

                <div>
                  <Reveal variant="fade-left" delay={0.15}>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                      What We Deliver
                    </h3>
                    <SlideInLine />
                  </Reveal>
                  <StaggerContainer staggerDelay={0.07} variant="fade-up" style={{ marginTop: 16 }}>
                    {s.deliverables.map((d) => (
                      <RevealItem key={d}>
                        <div className="flex items-start gap-2 text-sm text-slate-700 py-1">
                          <span className="mt-0.5 font-bold text-orange-500" aria-hidden="true">&#10003;</span>
                          {d}
                        </div>
                      </RevealItem>
                    ))}
                  </StaggerContainer>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process steps */}
      <section className="bg-slate-50 px-6 py-20" aria-labelledby="process-heading">
        <SectionHeading
          eyebrow="How We Work"
          title="A Process That Removes Uncertainty"
          description="Predictable delivery, transparent communication, and outcomes you can measure."
        />
        <div className="mx-auto mt-14 max-w-5xl">
          <ol className="grid gap-6 md:grid-cols-5">
            {steps.map((step, i) => (
              <Reveal key={step.n} variant="scale-up" delay={i * 0.12}>
                <li className="flex flex-col items-center text-center px-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 font-display text-lg font-bold text-white"
                    style={{ boxShadow: "0 4px 14px rgba(249,115,22,0.35)" }}
                  >
                    {step.n}
                  </div>
                  <h3 className="mt-3 font-display font-semibold text-slate-900">{step.t}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">{step.b}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <Reveal variant="scale-up">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Not sure which service you need?
            </h2>
            <p className="mt-4 text-slate-600">
              Tell us your business challenge. Our team will map the right solution —
              no jargon, no commitment required.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-10 py-3 font-semibold text-white transition-transform hover:scale-105"
              style={{ boxShadow: "0 4px 16px rgba(249,115,22,0.35)" }}
            >
              Book a Free Consultation
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
