"use client";

import { useState } from "react";

const countries = [
  "Austria",
  "Belgium",
  "Bulgaria",
  "Canada",
  "Denmark",
  "France",
  "Germany",
  "India",
  "Italy",
  "Luxembourg",
  "Netherlands",
  "Norway",
  "Poland",
  "Spain",
  "Sweden",
  "Switzerland",
  "United Kingdom",
  "USA",
];

export function WelcomeModal() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-8 shadow-xl">
        <h2
          id="welcome-title"
          className="text-2xl font-bold text-ss-navy md:text-3xl"
        >
          Welcome to our Corporate website
        </h2>
        <p className="mt-4 text-ss-gray-600">
          Remain on the corporate website or explore our local offering by
          selecting a country.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="rounded bg-ss-navy px-6 py-3 text-center text-sm font-semibold text-white hover:bg-ss-navy-dark"
          >
            Stay here
          </button>
          <button
            type="button"
            className="rounded border-2 border-ss-navy px-6 py-3 text-center text-sm font-semibold text-ss-navy hover:bg-ss-gray-50"
          >
            Explore our local offering
          </button>
        </div>
        <div className="mt-8">
          <label className="block text-sm font-medium text-ss-navy">
            Select a country
          </label>
          <select className="mt-2 w-full rounded border border-ss-gray-100 px-3 py-2 text-ss-gray-600">
            <option value="">Choose…</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="mt-6 text-sm text-ss-red hover:underline"
        >
          Close
        </button>
      </div>
    </div>
  );
}
