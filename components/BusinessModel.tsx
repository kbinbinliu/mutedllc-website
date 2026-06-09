const models = [
  "App subscriptions",
  "One-time purchases",
  "Usage-based access",
  "In-app purchases",
  "Advertising",
  "Affiliate partnerships",
  "SaaS plans",
  "Licensing opportunities",
];

export function BusinessModel() {
  return (
    <section className="section bg-white">
      <div className="shell">
        <span className="eyebrow">Business Model</span>
        <div className="grid gap-12 lg:grid-cols-[1fr_.9fr]">
          <div>
            <h2 className="section-title">How our products create value.</h2>
            <p className="section-copy">
              Our goal is to build products that are useful enough for people to use repeatedly and
              valuable enough to support sustainable revenue. Each product is evaluated on its own
              audience, economics, and long-term usefulness.
            </p>
          </div>
          <div className="grid grid-cols-2 border-l border-t border-[#d9ddda]">
            {models.map((model, index) => (
              <div
                key={model}
                className="flex min-h-24 items-center border-b border-r border-[#d9ddda] px-5 text-sm font-semibold"
              >
                <span className="mr-3 text-xs text-[#2457d6]">{String(index + 1).padStart(2, "0")}</span>
                {model}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
