import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { NewsletterForm } from "@/components/site/NewsletterForm";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const stats = [
  { value: "51K+", label: "People worldwide" },
  { value: "30", label: "Countries" },
  { value: "€5.8B", label: "Annual revenue" },
  { value: "#1", label: "In digital trust" },
];

const services = [
  {
    icon: "✦",
    title: "Artificial Intelligence",
    description:
      "From generative models to computer vision — we ship AI that actually works in production.",
    color: "from-accent/20 to-pink/10",
    border: "border-accent/30",
  },
  {
    icon: "☁",
    title: "Cloud & Infra",
    description:
      "Multi-cloud architecture, Kubernetes at scale, and zero-downtime migrations.",
    color: "from-cyan/20 to-accent/10",
    border: "border-cyan/30",
  },
  {
    icon: "🛡",
    title: "Cybersecurity",
    description:
      "Threat intelligence, zero-trust architecture, and 24/7 SOC for real peace of mind.",
    color: "from-lime/20 to-cyan/10",
    border: "border-lime/30",
  },
  {
    icon: "⚡",
    title: "Digital Products",
    description:
      "Design-led engineering — from concept to launch in weeks, not quarters.",
    color: "from-orange/20 to-pink/10",
    border: "border-orange/30",
  },
  {
    icon: "🧠",
    title: "Consulting",
    description:
      "Strategy that bridges boardroom ambition and engineering reality.",
    color: "from-pink/20 to-accent/10",
    border: "border-pink/30",
  },
  {
    icon: "🔗",
    title: "Systems Integration",
    description:
      "We connect the dots — ERPs, APIs, data lakes — so your stack actually talks to itself.",
    color: "from-accent/20 to-cyan/10",
    border: "border-accent/30",
  },
];

const industries = [
  "Aerospace & Defence",
  "Financial Services",
  "Energy & Utilities",
  "Government & Public",
  "Retail & E-commerce",
  "Telecom & Media",
  "Transport & Mobility",
  "Space Tech",
];

const news = [
  {
    date: "Feb 2026",
    tag: "Recognition",
    title: "Neural AI named Top 15 Sourcing Standout by ISG",
  },
  {
    date: "Jan 2026",
    tag: "AI",
    title: "Is AI the ultimate game changer in information warfare?",
  },
  {
    date: "Jan 2026",
    tag: "Space",
    title: "Europe's space sector at a strategic crossroads",
  },
  {
    date: "Jan 2026",
    tag: "Finance",
    title: "The Digital Euro is coming — what banks need to know now",
  },
];

const marqueeItems = [
  "AI & Data",
  "Cloud Native",
  "Cybersecurity",
  "Digital Products",
  "Consulting",
  "Systems Integration",
  "Aerospace",
  "FinTech",
  "GovTech",
  "SpaceTech",
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* ======================== HERO ======================== */}
        <section className="relative flex min-h-dvh items-center justify-center overflow-hidden">
          {/* Background orbs */}
          <div
            className="animate-glow pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full blur-[120px]"
            style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)" }}
          />
          <div
            className="animate-glow pointer-events-none absolute -bottom-32 right-0 h-[400px] w-[400px] rounded-full blur-[100px]"
            style={{
              background: "radial-gradient(circle, var(--pink) 0%, transparent 70%)",
              animationDelay: "2s",
            }}
          />
          <div
            className="animate-glow pointer-events-none absolute right-1/3 top-1/4 h-[300px] w-[300px] rounded-full blur-[90px]"
            style={{
              background: "radial-gradient(circle, var(--cyan) 0%, transparent 70%)",
              animationDelay: "3.5s",
            }}
          />

          {/* Grid overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative z-10 mx-auto max-w-5xl px-5 py-32 text-center md:px-8 md:py-40">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card/80 px-4 py-1.5 text-xs font-medium text-text-muted backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
              Now hiring across 30 countries
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              We build the tech{" "}
              <span className="gradient-text">your generation</span>{" "}
              actually wants.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text-muted md:text-xl">
              Consulting, AI, product engineering, and cybersecurity — reimagined
              for a world that moves at the speed of a scroll.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#services"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-bg transition-all hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/25"
              >
                Explore what we do
                <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
              </a>
              <a
                href="#careers"
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle px-8 py-3.5 text-sm font-medium text-text transition-colors hover:border-accent/50 hover:bg-bg-card"
              >
                Join the crew
              </a>
            </div>

            {/* Stats */}
            <div className="mx-auto mt-20 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-2xl font-bold text-text sm:text-3xl">{s.value}</p>
                  <p className="mt-1 text-xs text-text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================== SCROLLING MARQUEE =================== */}
        <div className="border-y border-border-subtle bg-bg-card/50 py-4 overflow-hidden">
          <div className="animate-marquee flex w-max gap-8">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex items-center gap-3 whitespace-nowrap text-sm font-medium text-text-muted"
              >
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ===================== SERVICES BENTO ===================== */}
        <section id="services" className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-16 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                What we do
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                End-to-end tech,{" "}
                <span className="gradient-text">no fluff.</span>
              </h2>
              <p className="mt-4 text-text-muted md:text-lg">
                Six core capabilities, one mission: ship things that matter, fast.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div
                  key={s.title}
                  className={`group relative overflow-hidden rounded-2xl border ${s.border} bg-gradient-to-br ${s.color} p-6 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-black/30 md:p-8`}
                >
                  <span className="mb-4 block text-3xl" aria-hidden>
                    {s.icon}
                  </span>
                  <h3 className="text-lg font-semibold text-text">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {s.description}
                  </p>
                  <a
                    href="#"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    Learn more{" "}
                    <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                      →
                    </span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== INDUSTRIES PILLS ==================== */}
        <section id="industries" className="border-y border-border-subtle bg-bg-card/30 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-pink">
                Industries
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                Wherever the future is being built.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {industries.map((ind) => (
                <a
                  key={ind}
                  href="#"
                  className="rounded-full border border-border-subtle bg-bg-card px-5 py-2.5 text-sm font-medium text-text-muted transition-all hover:border-accent/50 hover:bg-bg-elevated hover:text-text hover:shadow-lg hover:shadow-accent/10"
                >
                  {ind}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ====================== INSIGHTS ====================== */}
        <section id="insights" className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-16 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-cyan">
                  Insights
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                  Fresh from the feed.
                </h2>
              </div>
              <a
                href="#"
                className="text-sm font-medium text-accent hover:text-accent-hover hover:underline"
              >
                View all →
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {news.map((n) => (
                <article
                  key={n.title}
                  className="group flex flex-col rounded-2xl border border-border-subtle bg-bg-card p-6 transition-all hover:border-accent/40 hover:shadow-xl hover:shadow-black/20"
                >
                  <div className="flex items-center gap-3 text-xs text-text-muted">
                    <span>{n.date}</span>
                    <span className="rounded-full bg-bg-elevated px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                      {n.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 flex-1 text-base font-semibold leading-snug text-text">
                    <a href="#" className="transition-colors group-hover:text-accent">
                      {n.title}
                    </a>
                  </h3>
                  <span className="mt-4 text-sm font-medium text-accent opacity-0 transition-all group-hover:opacity-100">
                    Read →
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================== CAREERS CTA ====================== */}
        <section id="careers" className="relative overflow-hidden py-24 md:py-32">
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 50%, var(--accent) 0%, transparent 70%)",
            }}
          />
          <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-lime">
              Careers
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
              Your career should feel like{" "}
              <span className="gradient-text">a cheat code.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-text-muted md:text-lg">
              Work on AI, space tech, fintech, and cybersecurity — alongside
              51,000 people who love what they do. Remote-friendly. Growth-first.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-bg hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/25"
              >
                Browse open roles
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle px-8 py-3.5 text-sm font-medium text-text hover:border-accent/50 hover:bg-bg-card"
              >
                Life at Neural AI
              </a>
            </div>
          </div>
        </section>

        {/* =================== CONTACT / NEWSLETTER =================== */}
        <section
          id="contact"
          className="border-t border-border-subtle bg-bg-card/50 py-24 md:py-32"
        >
          <div className="mx-auto max-w-2xl px-5 text-center md:px-8">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Stay in the loop.
            </h2>
            <p className="mt-3 text-text-muted">
              Get insights on AI, cybersecurity, and digital products — no spam,
              just signal.
            </p>
            <NewsletterForm />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
