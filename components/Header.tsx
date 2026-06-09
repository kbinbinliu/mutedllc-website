"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Studio", "#studio"],
  ["Products", "#products"],
  ["Approach", "#approach"],
  ["Contact", "#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#101418]/88 text-white backdrop-blur-xl">
      <div className="shell flex h-[70px] items-center justify-between">
        <a href="#" className="flex items-center gap-3 font-bold" aria-label="Muted LLC home">
          <span className="grid size-8 place-items-center bg-white text-sm text-[#101418]">M</span>
          <span>Muted LLC</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-white/70 transition hover:text-white">
              {label}
            </a>
          ))}
          <a
            href="#products"
            className="inline-flex h-10 items-center gap-2 bg-[#2457d6] px-4 text-sm font-semibold text-white transition hover:bg-[#376be8]"
          >
            Explore Products <ArrowUpRight size={16} />
          </a>
        </nav>

        <button
          type="button"
          className="grid size-10 place-items-center md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-[#101418] px-5 py-5 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-[1180px] flex-col">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 text-lg text-white/85"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
