import { Gauge, Gem, IterationCw, ScanSearch, ShieldCheck, Sprout } from "lucide-react";

const values = [
  [Gem, "Independent product ownership"],
  [Gauge, "AI-assisted development workflow"],
  [IterationCw, "Fast prototyping and iteration"],
  [ScanSearch, "Practical product thinking"],
  [ShieldCheck, "Lean, accountable operations"],
  [Sprout, "Long-term digital asset building"],
];

export function WhyMuted() {
  return (
    <section className="section bg-[#f5f6f4]">
      <div className="shell grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <span className="eyebrow">Why Muted</span>
          <h2 className="section-title !text-[clamp(36px,4.4vw,58px)]">
            Built for speed, focus, and long-term ownership.
          </h2>
          <p className="section-copy !text-base">
            We combine modern development tools with disciplined product thinking. The goal is not
            to chase every trend, but to create software that earns a useful place in people&apos;s
            workflows.
          </p>
        </div>
        <div className="grid gap-px bg-[#d2d7d3] sm:grid-cols-2">
          {values.map(([Icon, label]) => (
            <div key={label as string} className="flex min-h-36 items-end gap-4 bg-white p-6">
              <Icon className="shrink-0 text-[#e66c57]" size={24} />
              <strong className="text-[16px] leading-6">{label as string}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
