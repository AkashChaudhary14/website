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

export function TopBar() {
  return (
    <div className="border-b border-ss-gray-100 bg-white text-sm text-ss-gray-600">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-2 px-4 py-2 md:px-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <a
            href="#"
            className="font-medium text-ss-navy hover:text-ss-red hover:underline"
          >
            Careers
          </a>
          <a
            href="#"
            className="font-medium text-ss-navy hover:text-ss-red hover:underline"
          >
            Newsroom
          </a>
          <label className="flex items-center gap-2">
            <span className="font-medium text-ss-navy">Global</span>
            <select
              className="max-w-[180px] cursor-pointer rounded border border-ss-gray-100 bg-white px-2 py-1 text-ss-gray-600"
              aria-label="Select country"
              defaultValue=""
            >
              <option value="" disabled>
                Select country
              </option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="text-ss-navy hover:text-ss-red hover:underline">
            English
          </a>
          <span className="text-ss-gray-100">|</span>
          <a href="#" className="text-ss-navy hover:text-ss-red hover:underline">
            Français
          </a>
        </div>
      </div>
    </div>
  );
}
