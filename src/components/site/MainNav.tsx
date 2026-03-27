"use client";

import Link from "next/link";
import { useState } from "react";

const services = [
  "Consulting - Sopra Steria Next",
  "Artificial Intelligence",
  "Technology Services",
  "Systems Integration",
  "Software",
  "Business Process Services",
  "Infrastructure Management",
  "Cybersecurity",
  "Information warfare",
];

const industries = [
  "Aeronautics",
  "Defence & Security",
  "Energy & Utilities",
  "Financial Services",
  "Insurance & Social",
  "Government",
  "Retail",
  "Telecommunication, Media & Entertainment",
  "Transport",
  "Space",
];

const investors = [
  "Sopra Steria overview",
  "Corporate Governance",
  "Financial publications & reports",
  "Investors Relations / Shareholders",
  "Financial transaction & other documents",
  "Sopra Steria Share",
  "Regulated information",
  "Group’s News",
  "Corporate Responsibility",
  "Ethics and Compliance",
  "Protection of personal data",
];

const about = [
  "Our mission",
  "History",
  "Strategic Alliances",
  "Ethics and compliance",
  "Protection of personal data",
  "Our Commitments",
  "Our offices",
  "Sopra Steria Ventures",
  "Market recognitions",
  "Tech in sports",
];

function MegaColumn({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="min-w-[200px]">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ss-gray-600">
        {title}
      </p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item}>
            <a
              href="#"
              className="text-sm text-ss-navy hover:text-ss-red hover:underline"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MainNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[100] border-b border-ss-gray-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link href="/" className="group flex shrink-0 flex-col leading-tight">
          <span className="text-xl font-bold tracking-tight text-ss-navy md:text-2xl">
            Sopra Steria
          </span>
          <span className="hidden text-xs text-ss-gray-600 sm:block">
            The world is how we shape it
          </span>
        </Link>

        <nav
          className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-1"
          aria-label="Main"
        >
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-ss-navy hover:text-ss-red"
            >
              Services
              <span className="text-ss-gray-600" aria-hidden>
                ▾
              </span>
            </button>
            <div className="invisible absolute right-0 top-full z-50 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="flex min-w-[320px] gap-8 rounded border border-ss-gray-100 bg-white p-6 shadow-lg">
                <MegaColumn title="Services" items={services} />
              </div>
            </div>
          </div>

          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-ss-navy hover:text-ss-red"
            >
              Industries
              <span className="text-ss-gray-600" aria-hidden>
                ▾
              </span>
            </button>
            <div className="invisible absolute right-0 top-full z-50 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="flex min-w-[280px] gap-8 rounded border border-ss-gray-100 bg-white p-6 shadow-lg">
                <MegaColumn title="Industries" items={industries} />
              </div>
            </div>
          </div>

          <a
            href="#"
            className="px-3 py-2 text-sm font-medium text-ss-navy hover:text-ss-red"
          >
            Insights
          </a>

          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-ss-navy hover:text-ss-red"
            >
              Investors
              <span className="text-ss-gray-600" aria-hidden>
                ▾
              </span>
            </button>
            <div className="invisible absolute right-0 top-full z-50 max-h-[min(70vh,480px)] overflow-y-auto pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="min-w-[300px] rounded border border-ss-gray-100 bg-white p-6 shadow-lg">
                <MegaColumn title="Investors" items={investors} />
              </div>
            </div>
          </div>

          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-ss-navy hover:text-ss-red"
            >
              About us
              <span className="text-ss-gray-600" aria-hidden>
                ▾
              </span>
            </button>
            <div className="invisible absolute right-0 top-full z-50 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="min-w-[260px] rounded border border-ss-gray-100 bg-white p-6 shadow-lg">
                <MegaColumn title="About us" items={about} />
              </div>
            </div>
          </div>

          <a
            href="#"
            className="ml-2 whitespace-nowrap px-3 py-2 text-sm font-medium text-ss-navy hover:text-ss-red"
          >
            Shareholders&apos; Meeting
          </a>

          <button
            type="button"
            className="ml-4 flex h-10 w-10 items-center justify-center rounded border border-ss-gray-100 text-ss-navy hover:border-ss-navy"
            aria-label="Search"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded border border-ss-gray-100 text-ss-navy"
            aria-label="Search"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 flex-col items-center justify-center gap-1 rounded border border-ss-gray-100 px-3 text-ss-navy"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open main menu"}
          >
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="max-h-[70vh] overflow-y-auto border-t border-ss-gray-100 bg-white px-4 py-4 lg:hidden"
        >
          <ul className="space-y-4 text-sm font-medium text-ss-navy">
            <li>
              <p className="mb-2 text-xs uppercase text-ss-gray-600">Services</p>
              <ul className="space-y-2 pl-2">
                {services.slice(0, 6).map((s) => (
                  <li key={s}>
                    <a href="#" className="hover:text-ss-red">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <p className="mb-2 text-xs uppercase text-ss-gray-600">
                Industries
              </p>
              <ul className="space-y-2 pl-2">
                {industries.slice(0, 6).map((s) => (
                  <li key={s}>
                    <a href="#" className="hover:text-ss-red">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <a href="#" className="hover:text-ss-red">
                Insights
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-ss-red">
                Investors
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-ss-red">
                About us
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
