const steps = [
  ["Research", "We look for real user needs, market gaps, and simple product opportunities."],
  ["Prototype", "We turn promising ideas into working prototypes using AI-assisted development and focused experimentation."],
  ["Launch", "We release focused versions, test with real users, and measure what works."],
  ["Improve", "We refine products through usage, feedback, performance, and long-term business potential."],
];

export function Approach() {
  return (
    <section id="approach" className="section bg-[#e8ece9]">
      <div className="shell">
        <span className="eyebrow">Our Approach</span>
        <h2 className="section-title">How we build.</h2>
        <div className="mt-14 grid border-t border-[#bbc2bd] md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, copy], index) => (
            <article key={title} className="relative border-b border-[#bbc2bd] py-8 pr-7 md:border-r md:pl-7 first:pl-0 lg:border-b-0">
              <span className="text-sm font-bold text-[#2457d6]">0{index + 1}</span>
              <h3 className="mt-14 text-2xl font-bold">{title}</h3>
              <p className="mt-4 text-[15px] leading-7 text-[#5e6861]">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
