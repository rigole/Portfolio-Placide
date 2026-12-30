import { cardStyle, linkStyle } from "@/components/work/styles";
import { DEVTO_PROFILE, FEATURED_ARTICLES } from "@/content/articles";
import type { Dictionary } from "@/content/dictionary";
import type { Language } from "@/content/languages";
import { getLatestArticles } from "@/lib/devto";

type ArticlesSectionProps = { language: Language; text: Dictionary["articles"] };

const titleLinkStyle =
  "transition-colors hover:text-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber";

/** Articles from dev.to: three chosen ones, then the latest if dev.to answers. */
export async function ArticlesSection({ language, text }: ArticlesSectionProps) {
  const latest = await getLatestArticles();
  // UTC, so the day does not depend on where the server runs.
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" });
  const formatDate = (date: string) => dateFormat.format(new Date(date));

  return (
    <section id="articles" className="relative z-20 px-[5%] py-[60px]">
      <h2 className="mb-11 max-w-[860px] font-heading text-[clamp(36px,5vw,66px)] leading-[1.05] font-semibold tracking-[-0.05em] text-balance">
        {text.title}
      </h2>

      <div className="grid gap-5 min-[901px]:grid-cols-3">
        {FEATURED_ARTICLES.map((article) => (
          <article key={article.url} className={`${cardStyle} px-6 py-8 min-[901px]:p-9`}>
            <p className="mb-3 text-base text-ice-dim">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
            </p>
            <h3 className="mb-4 font-heading text-[24px] leading-[1.25] font-semibold tracking-[-0.03em] text-pretty">
              <a href={article.url} lang="en" className={titleLinkStyle}>
                {article.title}
              </a>
            </h3>
            <p className="text-ice-muted">{article.summary[language]}</p>
          </article>
        ))}
      </div>

      {latest.length > 0 && (
        <div className="mt-14">
          <h3 className="mb-5 font-heading text-[28px] leading-[1.15] font-semibold tracking-[-0.035em]">
            {text.latest}
          </h3>
          <ul className="border-b border-card-edge">
            {latest.map((article) => (
              <li
                key={article.url}
                className="flex flex-col gap-x-8 gap-y-1 border-t border-card-edge py-4 min-[901px]:flex-row min-[901px]:items-baseline min-[901px]:justify-between"
              >
                <a
                  href={article.url}
                  lang="en"
                  className={`min-w-0 font-semibold break-words ${titleLinkStyle}`}
                >
                  {article.title}
                </a>
                <p className="shrink-0 text-base text-ice-dim">
                  <time dateTime={article.date}>{formatDate(article.date)}</time>
                  {" · "}
                  {article.readingMinutes} {text.minutesToRead}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <a href={DEVTO_PROFILE} className={`mt-8 py-2.5 ${linkStyle}`}>
        {text.all}
      </a>
    </section>
  );
}
