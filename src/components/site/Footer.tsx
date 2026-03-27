const footerLinks = [
  "Manage your cookies",
  "Contact us",
  "Terms of use",
  "Personal Data Protection Notice",
  "Warning alert - scam / identify theft",
  "Site map",
  "Accessibility",
  "Cookies policy",
];

const social = [
  { name: "Twitter", href: "#" },
  { name: "Linkedin", href: "#" },
  { name: "Youtube", href: "#" },
  { name: "Instagram", href: "#" },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-ss-navy-dark text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8">
        <div className="mb-10 border-b border-white/10 pb-10">
          <p className="text-lg font-semibold leading-snug md:text-xl">
            Sopra Steria — The world is how we shape it
          </p>
          <p className="mt-4 max-w-3xl text-sm text-white/80">
            Sopra Steria, a major Tech player in Europe with 51,000 employees in
            nearly 30 countries, is recognised for its consulting, digital
            services and solutions.
          </p>
        </div>
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {footerLinks.map((label) => (
              <li key={label}>
                <a href="#" className="text-white/90 hover:text-white hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-6 text-sm">
            {social.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  className="text-white/90 hover:text-white hover:underline"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-center text-xs text-white/60 md:text-left">
          Sopra Steria © {new Date().getFullYear()} — Demo clone for educational
          purposes only.
        </p>
      </div>
    </footer>
  );
}
