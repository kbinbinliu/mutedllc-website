import {
  Bot,
  Boxes,
  Clapperboard,
  Layers3,
  Smartphone,
  Workflow,
} from "lucide-react";

const categories = [
  [Bot, "AI Utility Apps", "Focused tools that help users complete specific tasks faster with AI."],
  [Smartphone, "Mobile Apps", "Consumer and productivity apps designed for everyday use."],
  [Layers3, "Web-Based SaaS Tools", "Subscription-friendly tools built for repeat usage and scalable operations."],
  [Workflow, "Automation Products", "Software that simplifies workflows, data handling, and repetitive digital tasks."],
  [Clapperboard, "Content & Creator Tools", "Products that help creators plan, produce, organize, or monetize digital content."],
  [Boxes, "Niche Digital Products", "Small, focused products built for specific markets, use cases, or communities."],
];

export function ProductCategories() {
  return (
    <section id="products" className="section bg-white">
      <div className="shell">
        <span className="eyebrow">Product Categories</span>
        <h2 className="section-title">What we build.</h2>
        <div className="mt-14 grid gap-px bg-[#d9ddda] border border-[#d9ddda] md:grid-cols-2 lg:grid-cols-3">
          {categories.map(([Icon, title, copy], index) => (
            <article
              key={title as string}
              className="group min-h-[280px] bg-white p-8 transition hover:bg-[#f1f5ff]"
            >
              <div className="flex items-start justify-between">
                <Icon className="text-[#2457d6]" size={30} />
                <span className="text-xs font-bold text-[#98a0a5]">0{index + 1}</span>
              </div>
              <h3 className="mt-16 text-2xl font-bold">{title as string}</h3>
              <p className="mt-4 text-[15px] leading-7 text-[#667078]">{copy as string}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
