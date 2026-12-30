import type { Dictionary } from "@/content/dictionary";
import { CONTACT } from "@/content/projects";

/** Two ways to start: a job, or a product to build. Each opens an email. */
export function VisitorCards({ text }: { text: Dictionary["visitors"] }) {
  const cards = [
    {
      ...text.hiring,
      subject: "Job opportunity",
      card: "bg-azure",
      button: "bg-white text-card focus-visible:outline-white",
    },
    {
      ...text.building,
      subject: "Project",
      card: "bg-amber text-card",
      button: "bg-card text-white focus-visible:outline-card",
    },
  ];

  return (
    <section id="opportunities" className="relative z-20 px-[5%] py-[60px]">
      <div className="grid gap-5 min-[901px]:grid-cols-2">
        {cards.map(({ title, text: body, action, subject, card, button }) => (
          <div
            key={subject}
            className={`flex flex-col justify-between gap-7 rounded-[28px] px-6 py-9 min-[901px]:px-10 min-[901px]:py-11 ${card}`}
          >
            <div>
              <h2 className="mb-3 font-heading text-[36px] leading-[1.1] font-semibold tracking-[-0.045em]">
                {title}
              </h2>
              <p className="text-xl leading-[1.55]">{body}</p>
            </div>
            <a
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`}
              className={`self-start rounded-full px-[26px] py-3.5 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 ${button}`}
            >
              {action}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
