const links = [
  ["Studio", "#studio"],
  ["Products", "#products"],
  ["Approach", "#approach"],
  ["Contact", "#contact"],
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101418] py-10 text-white">
      <div className="shell flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <strong className="text-xl">Muted LLC</strong>
          <p className="mb-0 mt-3 max-w-md text-sm leading-6 text-white/50">
            Independent AI app studio building and operating digital products.
          </p>
        </div>
        <div className="flex flex-col gap-5 md:items-end">
          <nav className="flex flex-wrap gap-6 text-sm text-white/65" aria-label="Footer navigation">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="hover:text-white">{label}</a>
            ))}
          </nav>
          <p className="m-0 text-xs text-white/38">© 2026 Muted LLC. All rights reserved. · mutedllc.com</p>
        </div>
      </div>
    </footer>
  );
}
