import type { Dictionary } from "@/content/dictionary";
import { CONTACT } from "@/content/projects";

const linkStyle =
  "transition-colors hover:text-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber";

/**
 * The scene writes "Hello" above these links. The height follows the screen, so
 * that the word never ends up behind the visitor cards on a tall screen.
 */
export function ContactSection({ title }: { title: Dictionary["contactTitle"] }) {
  return (
    <section
      id="contact"
      className="relative z-20 flex min-h-svh flex-col justify-end px-[5%] pt-[60px] pb-14 min-[901px]:min-h-[max(720px,85svh)]"
    >
      <div className="flex flex-wrap items-end justify-between gap-7">
        <div className="min-w-0">
          <h2 className="mb-2 text-[21px] text-ice-muted">{title}</h2>
          <a
            href={`mailto:${CONTACT.email}`}
            className={`font-heading text-[clamp(25px,5vw,66px)] leading-[1.2] font-semibold tracking-[-0.05em] ${linkStyle}`}
          >
            {CONTACT.email}
          </a>
        </div>
        <div className="flex gap-7">
          <a href={CONTACT.github} className={`py-2.5 font-semibold underline ${linkStyle}`}>
            GitHub
          </a>
          <a href={CONTACT.linkedin} className={`py-2.5 font-semibold underline ${linkStyle}`}>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
