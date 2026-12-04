import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, Counter, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Orizo Technologies | Business Solutions & EdTech Software Development",
  description:
    "Orizo Technologies delivers cutting-edge software solutions for large and small scale businesses, and transformative EdTech platforms that redefine learning.",
};

const stats = [
  { label: "Enterprises Served", value: 120, suffix: "+" },
  { label: "Projects Delivered", value: 300, suffix: "+" },
  { label: "Orizo Tech Learners", value: 500, suffix: "+" },
  { label: "Success Rate", value: 98, suffix: "%" },
];

const capabilities = [
  {
    id: "enterprise",
    icon: "🏢",
    title: "Enterprise Solutions",
    desc: "End-to-end digital transformation for large-scale organisations: ERP, CRM, workflow automation, and analytics platforms built for reliability at scale.",
  },
  {
    id: "smb",
    icon: "🚀",
    title: "SMB Growth Suite",
    desc: "Affordable, scalable digital tools purpose-built for small and medium businesses — from e-commerce and POS to custom apps and cloud migration.",
  },
  {
    id: "edtech",
    icon: "🎓",
    title: "EdTech Platforms",
    desc: "LMS, virtual classrooms, gamified learning, and skill-assessment engines that connect educators with learners across any device.",
  },
  {
    id: "ai",
    icon: "🤖",
    title: "AI & Data Analytics",
    desc: "Machine learning models, predictive dashboards, NLP, and AI-driven automation that convert your business data into strategic decisions.",
  },
  {
    id: "cloud",
    icon: "☁️",
    title: "Cloud & DevOps",
    desc: "AWS, GCP, and Azure infrastructure design, CI/CD pipelines, container orchestration and 24x7 managed operations for zero-downtime deployments.",
  },
  {
    id: "mobile",
    icon: "📱",
    title: "Mobile & Web Apps",
    desc: "High-performance React, Next.js, React Native and Flutter apps with premium UX, robust APIs and seamless integration to any existing system.",
  },
];

const whyOrizo = [
  { title: "Business-First Thinking", body: "Every line of code is tied to a measurable business outcome. We don't build for technology — we build for results." },
  { title: "Proven at Scale", body: "From 10-person startups to 10,000-employee enterprises, our architecture scales with your ambitions." },
  { title: "EdTech DNA", body: "We build platforms used by thousands of learners daily, with engagement, retention and assessment baked in by default." },
  { title: "Transparent Delivery", body: "Live dashboards, sprint reports and direct access to your team. No black boxes, ever." },
];

const testimonials = [
  {
    quote:
      "Orizo rebuilt our internal ops platform in 90 days. The result was a 40% cut in process overhead. I've never seen a team this aligned with business goals.",
    author: "Priya Sharma",
    role: "COO, RetailEdge India",
  },
  {
    quote:
      "Their EdTech team delivered a full LMS for our training academy on time and on budget. Student engagement jumped 3x in the first month.",
    author: "Rajan Verma",
    role: "Director, ProSkill Academy",
  },
  {
    quote:
      "We needed a scalable cloud migration with no downtime. Orizo's DevOps team executed flawlessly. We've had 99.98% uptime ever since.",
    author: "Meera Krishnan",
    role: "CTO, LogiFreight Ltd.",
  },
];

export default function HomePage() {
  // Orizo Technologies Home Page with office background
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-20">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/orizo-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
        {/* Overlay for better text readability */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-block rounded-full border border-orange-300 bg-orange-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-600">
              Transforming Business Through Technology
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
              Technology That{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">Scales With</span>
              <br /> Your Business
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-100 sm:text-lg">
              Orizo Technologies delivers custom software, enterprise digital
              transformation, and EdTech platforms — built to grow your business,
              empower your teams, and educate the world.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/services"
                className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-3 font-semibold text-white transition-transform hover:scale-105"
                style={{ boxShadow: "0 4px 16px rgba(249,115,22,0.35)" }}
              >
                Explore Solutions
              </Link>
              <Link
                href="/contact"
                className="rounded-full border-2 border-orange-500 px-8 py-3 font-semibold text-orange-600 transition-colors hover:bg-orange-500 hover:text-white"
              >
                Talk to an Expert &rarr;
              </Link>
            </div>
          </Reveal>
        </div>

        <div aria-hidden="true" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1">
          <span className="text-xs text-white/80">Scroll to explore</span>
          <div className="h-8 w-0.5 animate-bounce rounded-full bg-gradient-to-b from-orange-400 to-transparent" />
        </div>
      </section>

      {/* STATS */}
      <section className="bg-slate-50 py-16 border-y border-slate-100" aria-label="Company stats">
        <div className="mx-auto max-w-6xl px-6">
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <Reveal key={s.label} className="text-center">
                <dd className="font-display text-4xl font-bold text-slate-900 sm:text-5xl">
                  <Counter target={s.value} suffix={s.suffix} />
                </dd>
                <dt className="mt-2 text-sm text-slate-500">{s.label}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="py-24 px-6" aria-labelledby="cap-heading">
        <SectionHeading
          eyebrow="What We Build"
          title="Solutions Designed for Every Business Stage"
          description="From startup sprints to enterprise transformations and EdTech ecosystems — Orizo has the team, tools, and track record to deliver."
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <article className="glass group h-full rounded-2xl p-6 transition-transform hover:-translate-y-1">
                <span className="text-3xl" role="img" aria-label={c.title}>
                  {c.icon}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.desc}</p>
                <Link
                  href={`/services#${c.id}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange-600 hover:gap-2 transition-all"
                >
                  Learn more &rarr;
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY ORIZO */}
      <section className="bg-slate-50 py-24 px-6" aria-labelledby="why-heading">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Why Orizo"
            title="Built for Real Business Outcomes"
            description="We don't do generic. Every solution is mapped to your business model, your users, and your growth targets."
          />
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
            {whyOrizo.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.1}>
                <div className="glass rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-white font-bold text-sm">
                      {i + 1}
                    </span>
                    <h3 className="font-display font-semibold text-slate-900">{w.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6" aria-labelledby="testimonials-heading">
        <SectionHeading
          eyebrow="Client Stories"
          title="Trusted by Teams Across Industries"
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.author} delay={i * 0.1}>
              <figure className="glass h-full rounded-2xl p-6">
                <blockquote>
                  <p className="text-sm leading-relaxed text-slate-700 before:content-['\u201C'] after:content-['\u201D']">
                    {t.quote}
                  </p>
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-bold text-white">
                    {t.author[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{t.author}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="px-6 py-24">
        <Reveal>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500/20 to-amber-400/10 p-px">
            <div className="rounded-[1.45rem] bg-white px-8 py-14 text-center shadow-xl">
              <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                Ready to build something{" "}
                <span className="text-gradient">remarkable?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-600">
                Whether you are scaling an enterprise, digitising your SMB, or building
                the next EdTech unicorn — let&apos;s start the conversation.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Link
                  href="/contact"
                  className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-10 py-3 font-semibold text-white transition-transform hover:scale-105"
                  style={{ boxShadow: "0 4px 16px rgba(249,115,22,0.35)" }}
                >
                  Start Your Project
                </Link>
                <Link href="/case-studies" className="text-sm font-semibold text-orange-600 hover:underline">
                  View case studies &rarr;
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
