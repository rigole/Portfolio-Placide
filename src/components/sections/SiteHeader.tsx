import { LanguageLink } from "@/components/sections/LanguageLink";
import type { Dictionary } from "@/content/dictionary";
import { SHOW_ASSISTANT } from "@/content/features";
import type { Language } from "@/content/languages";

const focusStyle =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber";
const linkStyle = `py-2.5 transition-colors hover:text-amber ${focusStyle}`;

type SiteHeaderProps = { language: Language; text: Dictionary["header"] };

export function SiteHeader({ language, text }: SiteHeaderProps) {
  const links = [
    { label: text.work, href: "#work" },
    { label: text.articles, href: "#articles" },
    ...(SHOW_ASSISTANT ? [{ label: text.ask, href: "#ask" }] : []),
    { label: text.contact, href: "#contact" },
  ];

  return (
    <header className="relative flex flex-wrap items-center justify-between gap-x-8 gap-y-2 px-[5%] py-[22px]">
      <a href="#top" className={`font-heading font-semibold ${linkStyle}`}>
        Placide Rigole Foleu
      </a>
      <nav
        aria-label={text.navLabel}
        className="flex flex-wrap items-center gap-x-4 gap-y-1 max-[359px]:gap-x-2.5 min-[901px]:gap-x-[26px]"
      >
        {links.map((link) => (
          <a key={link.label} href={link.href} className={linkStyle}>
            {link.label}
          </a>
        ))}
        <LanguageLink
          to={language === "en" ? "fr" : "en"}
          label={text.otherLanguage.label}
          className={`flex min-h-11 min-w-[52px] items-center justify-center rounded-full border border-control-edge bg-night/60 text-base font-semibold transition-colors hover:text-amber ${focusStyle}`}
        >
          {text.otherLanguage.short}
        </LanguageLink>
      </nav>
    </header>
  );
}
