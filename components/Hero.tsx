import Image from "next/image";
import { ArrowDownRight, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[780px] overflow-hidden bg-[#101418] pt-[70px] text-white">
      <Image
        src="/muted-product-ecosystem.png"
        alt="Abstract AI product ecosystem showing applications, analytics, and a product lifecycle"
        fill
        priority
        className="object-cover object-[64%_center] opacity-80"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#101418_0%,#101418_34%,rgba(16,20,24,.74)_52%,rgba(16,20,24,.08)_100%)]" />
      <div className="shell relative z-10 flex min-h-[710px] items-center py-20">
        <div className="max-w-[690px] reveal">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase text-white/65">
            <span className="h-px w-8 bg-[#e66c57]" />
            Independent AI Product Studio
          </p>
          <h1 className="m-0 text-[clamp(48px,7.2vw,96px)] font-[760] leading-[0.98]">
            Building AI-powered apps for the modern digital economy.
          </h1>
          <p className="mt-7 max-w-[620px] text-[18px] leading-8 text-white/68">
            Muted LLC creates, launches, and operates its own apps, tools, and digital products using
            AI-assisted development, automation, and considered product design.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#products"
              className="inline-flex h-13 items-center gap-3 bg-[#2457d6] px-6 font-semibold transition hover:bg-[#376be8]"
            >
              Explore Products <ArrowRight size={18} />
            </a>
            <a
              href="#studio"
              className="inline-flex h-13 items-center gap-3 border border-white/30 px-6 font-semibold transition hover:border-white hover:bg-white/8"
            >
              About the Studio <ArrowDownRight size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/12 bg-black/20 backdrop-blur-md">
        <div className="shell grid grid-cols-4 divide-x divide-white/12 py-5 text-center text-xs font-bold uppercase text-white/70">
          {["Idea", "Build", "Launch", "Grow"].map((step, index) => (
            <span key={step}>
              <b className="mr-2 text-[#73c8b4]">0{index + 1}</b>
              {step}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
