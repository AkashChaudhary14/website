export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle cx="20" cy="20" r="18" stroke="url(#logo-grad)" strokeWidth="2" opacity="0.5" />

      {/* Neural network nodes */}
      <circle cx="20" cy="10" r="3" fill="url(#logo-grad)" />
      <circle cx="10" cy="20" r="3" fill="url(#logo-grad)" />
      <circle cx="30" cy="20" r="3" fill="url(#logo-grad)" />
      <circle cx="15" cy="30" r="3" fill="url(#logo-grad)" />
      <circle cx="25" cy="30" r="3" fill="url(#logo-grad)" />
      <circle cx="20" cy="20" r="4" fill="url(#logo-grad)" />

      {/* Connections between nodes */}
      <line x1="20" y1="10" x2="20" y2="20" stroke="url(#logo-grad)" strokeWidth="1.2" opacity="0.6" />
      <line x1="10" y1="20" x2="20" y2="20" stroke="url(#logo-grad)" strokeWidth="1.2" opacity="0.6" />
      <line x1="30" y1="20" x2="20" y2="20" stroke="url(#logo-grad)" strokeWidth="1.2" opacity="0.6" />
      <line x1="20" y1="20" x2="15" y2="30" stroke="url(#logo-grad)" strokeWidth="1.2" opacity="0.6" />
      <line x1="20" y1="20" x2="25" y2="30" stroke="url(#logo-grad)" strokeWidth="1.2" opacity="0.6" />
      <line x1="20" y1="10" x2="10" y2="20" stroke="url(#logo-grad)" strokeWidth="0.8" opacity="0.35" />
      <line x1="20" y1="10" x2="30" y2="20" stroke="url(#logo-grad)" strokeWidth="0.8" opacity="0.35" />
      <line x1="10" y1="20" x2="15" y2="30" stroke="url(#logo-grad)" strokeWidth="0.8" opacity="0.35" />
      <line x1="30" y1="20" x2="25" y2="30" stroke="url(#logo-grad)" strokeWidth="0.8" opacity="0.35" />

      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a78bfa" />
          <stop offset="0.5" stopColor="#f472b6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
  );
}
