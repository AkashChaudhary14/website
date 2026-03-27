"use client";

export function NewsletterForm() {
  return (
    <form
      className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="you@email.com"
        className="flex-1 rounded-full border border-border-subtle bg-bg px-5 py-3 text-sm text-text placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        required
      />
      <button
        type="submit"
        className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition-colors hover:bg-accent-hover"
      >
        Subscribe
      </button>
    </form>
  );
}
