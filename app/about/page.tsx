import type { Metadata } from "next";
import { Reveal, StaggerContainer, RevealItem, SectionHeading, SlideInLine } from "@/components/ui";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Our Story, Mission & Team",
  description:
    "Learn how Orizo Technologies was founded, our mission to democratise technology for businesses of every size, and the people building the future with you.",
};

const values = [
  { icon: "⚡", title: "Speed Without Shortcuts", body: "We move fast, but we never compromise on code quality, security, or user experience. Every decision is intentional." },
  { icon: "🤝", title: "Partnership, Not Vending", body: "We embed with your team, learn your domain, and treat your problem as our problem. That's why clients stay for years, not months." },
  { icon: "📊", title: "Metrics-Driven Delivery", body: "Every feature shipped is tied to a business KPI. We define success criteria at the start and measure against them at the end." },
  { icon: "🌍", title: "Inclusive Technology", body: "We build accessible, multilingual products that work for every user — from enterprise power users to first-time internet users." },
  { icon: "🔒", title: "Security by Design", body: "Data protection, compliance, and security are non-negotiables baked into our architecture from day one, not bolted on at the end." },
  { icon: "🎓", title: "EdTech for Impact", body: "Education technology is not just a revenue stream for us — it's a mission. We build platforms that make quality learning accessible." },
];

const team = [
  { name: "Orizo Founders", role: "Leadership Team", initial: "F", bio: "Seasoned product and engineering leaders with experience across FAANG, enterprise SaaS and education startups." },
  { name: "Engineering Guild", role: "30+ Engineers", initial: "E", bio: "Full-stack, cloud, ML and mobile specialists who have shipped at scale — from seed to Series C and beyond." },
  { name: "Design Studio", role: "UX & Product Design", initial: "D", bio: "Human-centred designers who obsess over usability, accessibility and the emotional quality of every interaction." },
  { name: "EdTech Specialists", role: "Learning Engineers", initial: "L", bio: "Instructional designers and platform engineers who understand pedagogy as well as they understand code." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-orange-50 px-6 pb-16 pt-32 grid-overlay">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-hero-gradient opacity-70" />
        <div className="relative mx-auto max-w-3xl text-center">
          <Reveal variant="fade-down">
            <span className="inline-block rounded-full border border-orange-300 bg-orange-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-600">
              About Orizo
            </span>
          </Reveal>
          <Reveal delay={0.15} variant="fade-up">
            <h1 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              We Build Technology That{" "}
              <span className="text-gradient">Moves Business Forward</span>
            </h1>
          </Reveal>
          <Reveal delay={0.25} variant="fade-up">
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Orizo Technologies was founded on a single conviction: every business —
              regardless of size or sector — deserves access to world-class technology.
              We bridge the gap between ambition and execution.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission block */}
      <section className="px-6 py-20" aria-labelledby="mission-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
          <Reveal variant="fade-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-orange-600">Our Mission</p>
              <SlideInLine />
              <h2 id="mission-heading" className="mt-4 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                Democratise Technology. Accelerate Growth.
              </h2>
              <p className="mt-5 text-slate-600 leading-relaxed">
                Large enterprises have always had access to premium engineering talent
                and cutting-edge technology. We exist to give the same quality of
                solutions to growing businesses, startups, and educators who need it
                most.
              </p>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Our EdTech division is driven by a parallel mission: to make quality
                learning accessible at scale, using technology that adapts to every
                learner rather than forcing every learner to adapt to the technology.
              </p>
            </div>
          </Reveal>
          <Reveal variant="fade-right" delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Founded", value: "2020" },
                { label: "Team Size", value: "50+" },
                { label: "Countries", value: "8" },
                { label: "Industries", value: "15+" },
              ].map((s, i) => (
                <Reveal key={s.label} variant="scale-in" delay={i * 0.1}>
                  <div className="glass rounded-2xl p-6 text-center">
                    <p className="font-display text-3xl font-bold text-slate-900">{s.value}</p>
                    <p className="mt-1 text-sm text-slate-500">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 px-6 py-20" aria-labelledby="values-heading">
        <SectionHeading
          eyebrow="What We Stand For"
          title="Our Core Values"
          description="Six principles that guide every project, every decision, and every line of code we write."
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} variant="fade-up" delay={i * 0.08}>
              <div className="glass rounded-2xl p-6">
                <Reveal variant="scale-in" delay={i * 0.08 + 0.1}>
                  <span className="text-3xl" role="img" aria-label={v.title}>{v.icon}</span>
                </Reveal>
                <h3 className="mt-3 font-display font-semibold text-slate-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="px-6 py-20" aria-labelledby="team-heading">
        <SectionHeading
          eyebrow="The Team"
          title="Built by People Who Care"
          description="Orizo is made up of engineers, designers, and product thinkers who have shipped products at scale and understand what it takes to deliver."
        />
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} variant="scale-up" delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 font-display text-xl font-bold text-white">
                  {m.initial}
                </div>
                <h3 className="mt-3 font-display font-semibold text-slate-900">{m.name}</h3>
                <p className="text-xs text-orange-600 font-medium">{m.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{m.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 px-6 py-20">
        <Reveal variant="scale-up">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Join the businesses already growing with Orizo
            </h2>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-10 py-3 font-semibold text-white transition-transform hover:scale-105"
                style={{ boxShadow: "0 4px 16px rgba(249,115,22,0.35)" }}
              >
                Start a Conversation
              </Link>
              <Link href="/case-studies" className="text-sm font-semibold text-orange-600 hover:underline">
                Read our case studies &rarr;
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
