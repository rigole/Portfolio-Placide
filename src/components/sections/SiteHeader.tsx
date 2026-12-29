import { header } from "@/content/hero";

const linkStyle =
  "py-2.5 transition-colors hover:text-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber";

export function SiteHeader() {
  return (
    <header className="relative flex flex-wrap items-center justify-between gap-x-8 gap-y-2 px-[5%] py-[22px]">
      <a href="#top" className={`font-heading font-semibold ${linkStyle}`}>
        {header.name}
      </a>
      <nav aria-label={header.navLabel} className="flex flex-wrap items-center gap-x-[26px] gap-y-1">
        {header.links.map((link) => (
          <a key={link.label} href={link.href} className={linkStyle}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
