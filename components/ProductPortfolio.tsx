import { ArrowUpRight } from "lucide-react";

const products = [
  {
    type: "AI / Utility",
    title: "AI Utility Product",
    status: "In Development",
    copy: "A focused AI-powered tool designed to help users complete practical digital tasks with less friction.",
    color: "#2457d6",
  },
  {
    type: "Mobile / Consumer",
    title: "Mobile App Concept",
    status: "Research & Prototyping",
    copy: "A mobile-first product exploring simple, useful experiences for everyday users.",
    color: "#e66c57",
  },
  {
    type: "Workflow / Software",
    title: "Automation Tool",
    status: "Planning",
    copy: "A lightweight software tool focused on reducing repetitive work and improving digital workflows.",
    color: "#48a58f",
  },
];

export function ProductPortfolio() {
  return (
    <section className="section bg-[#101418] text-white">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow !text-[#9cb9ff]">Current Work</span>
            <h2 className="section-title">Product portfolio.</h2>
          </div>
          <p className="max-w-[430px] text-sm leading-6 text-white/55">
            Our current portfolio reflects products in active research, planning, and development.
            More details will be shared as they become available.
          </p>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.title} className="border border-white/14 bg-white/[.035] p-7">
              <div className="mb-14 flex items-start justify-between">
                <span className="text-xs font-bold uppercase text-white/48">{product.type}</span>
                <ArrowUpRight size={18} className="text-white/45" />
              </div>
              <span
                className="inline-flex border px-3 py-1.5 text-xs font-bold"
                style={{ borderColor: product.color, color: product.color }}
              >
                {product.status}
              </span>
              <h3 className="mt-5 text-2xl font-bold">{product.title}</h3>
              <p className="mt-4 text-[15px] leading-7 text-white/58">{product.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
