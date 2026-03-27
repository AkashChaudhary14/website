const footerSections = [
  {
    title: "Company",
    links: ["About", "Careers", "Newsroom", "Contact"],
  },
  {
    title: "Services",
    links: ["AI & Data", "Cloud", "Cybersecurity", "Consulting"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Cookies", "Accessibility"],
  },
];

const socials = [
  { label: "X", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "TikTok", href: "#" },
];

import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-subtle bg-bg">
      {/* Gradient divider line */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--accent) 20%, var(--pink) 50%, var(--cyan) 80%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand column */}
          <div>
            <p className="flex items-center gap-2 text-xl font-bold tracking-tight">
              <Logo className="h-7 w-7" />
              <span className="text-text">Neural AI</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-text-muted">
              Building the next wave of digital experiences — consulting, AI,
              and product innovation for a connected generation.
            </p>
          </div>

          {/* Link columns */}
          {footerSections.map((s) => (
            <div key={s.title}>
              <p className="text-xs font-semibold uppercase tracking-widest text-text-muted">
                {s.title}
              </p>
              <ul className="mt-4 space-y-3">
                {s.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-text-muted transition-colors hover:text-text"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-text-muted md:flex-row">
          <p>© {new Date().getFullYear()} Neural AI — Demo site</p>
          <ul className="flex flex-wrap gap-5">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="transition-colors hover:text-text"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
