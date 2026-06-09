import { Check } from "lucide-react";

const principles = [
  "We build and own our products",
  "We test promising ideas quickly",
  "We launch, learn, and improve",
  "We focus on practical tools, not hype",
  "We use AI to move faster without lowering the quality bar",
];

export function Studio() {
  return (
    <section id="studio" className="section bg-[#f5f6f4]">
      <div className="shell grid gap-14 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <span className="eyebrow">The Studio</span>
          <h2 className="section-title">An independent AI product studio.</h2>
          <p className="section-copy">
            Muted LLC researches market opportunities, designs practical software products, builds
            fast with AI-assisted workflows, and operates products after launch. Our focus is on
            useful apps that solve real problems and can grow into long-term digital assets.
          </p>
        </div>
        <div className="border-l border-[#cdd1ce] pl-0 lg:pl-10">
          {principles.map((item) => (
            <div key={item} className="flex items-start gap-4 border-b border-[#d9ddda] py-5 first:pt-0">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center bg-[#dce6ff] text-[#2457d6]">
                <Check size={16} strokeWidth={3} />
              </span>
              <p className="m-0 text-[17px] font-semibold leading-7">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
