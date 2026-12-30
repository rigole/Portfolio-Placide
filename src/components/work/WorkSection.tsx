import Image from "next/image";
import type { Dictionary } from "@/content/dictionary";
import { PROJECTS } from "@/content/projects";
// Imported so that Next.js reads their real size: they can be replaced freely.
import careersImage from "../../../public/images/ai-careers-advisor.png";
import financeImage from "../../../public/images/smart-finance.png";
import { DocubotCard } from "./DocubotCard";
import { BanknoteDrawing, BoardDrawing } from "./drawings";
import { ProjectCard } from "./ProjectCard";
import { cardStyle, largeTitleStyle, linkStyle, screenshotStyle, smallTitleStyle } from "./styles";

export function WorkSection({ text }: { text: Dictionary["work"] }) {
  const { careersAdvisor, smartFinance, fakeNoteChecker, taskboard, reactShop, airbnbLite } =
    PROJECTS;
  const moreProjects = [
    { ...reactShop, text: text.more.reactShop },
    { ...airbnbLite, text: text.more.airbnbLite },
  ];

  return (
    <section id="work" className="relative z-20 px-[5%] pt-[110px] pb-[60px]">
      <h2 className="mb-11 max-w-[860px] font-heading text-[clamp(36px,5vw,66px)] leading-[1.05] font-semibold tracking-[-0.05em] text-balance">
        {text.title}
      </h2>
      <div className="grid gap-5 min-[901px]:grid-cols-12">
        <article
          className={`group ${cardStyle} flex flex-col overflow-hidden min-[901px]:col-span-12 min-[901px]:flex-row min-[901px]:items-center`}
        >
          <div className="min-w-0 px-6 pt-8 pb-4 min-[901px]:flex-[1_1_0] min-[901px]:px-10 min-[901px]:py-12">
            <h3 className={`mb-3 ${largeTitleStyle}`}>{careersAdvisor.name}</h3>
            <p className="mb-4 text-xl leading-[1.55] text-ice-muted">{text.careersAdvisor.text}</p>
            <p className="mb-1 font-semibold text-amber">{careersAdvisor.stack}</p>
            <p className="text-ice-dim">{text.careersAdvisor.note}</p>
          </div>
          <div className="min-w-0 px-6 pt-4 pb-8 min-[901px]:flex-[1.7_1_0] min-[901px]:py-11 min-[901px]:pr-10 min-[901px]:pl-5">
            <Image
              src={careersImage}
              alt={text.careersAdvisor.imageAlt}
              sizes="(min-width: 901px) 55vw, 90vw"
              className={`${screenshotStyle} tilt:[transform:perspective(1500px)_rotateY(-13deg)_rotateX(4deg)]`}
            />
          </div>
        </article>

        <DocubotCard text={text} />

        <ProjectCard
          name={smartFinance.name}
          text={text.smartFinance.text}
          stack={smartFinance.stack}
          code={{ href: smartFinance.code, label: text.viewCode }}
          className="min-[901px]:col-span-7"
          visual={
            <Image
              src={financeImage}
              alt={text.smartFinance.imageAlt}
              sizes="(min-width: 901px) 50vw, 90vw"
              className={`${screenshotStyle} tilt:[transform:perspective(1300px)_rotateY(11deg)_rotateX(4deg)]`}
            />
          }
        />
        <ProjectCard
          name={fakeNoteChecker.name}
          text={text.fakeNoteChecker.text}
          stack={fakeNoteChecker.stack}
          note={text.inProgress}
          className="min-[901px]:col-span-5"
          visual={<BanknoteDrawing label={text.fakeNoteChecker.drawingLabel} />}
        />
        <ProjectCard
          name={taskboard.name}
          text={text.taskboard}
          stack={taskboard.stack}
          code={{ href: taskboard.code, label: text.viewCode }}
          className="min-[901px]:col-span-6"
          visual={<BoardDrawing />}
        />

        <article
          className={`${cardStyle} flex flex-col justify-between gap-6 px-6 py-8 min-[901px]:col-span-6 min-[901px]:p-9`}
        >
          <h3 className={smallTitleStyle}>{text.more.title}</h3>
          <div className="grid gap-5">
            {moreProjects.map((project) => (
              <div key={project.name} className="border-t border-card-edge pt-[18px]">
                <a href={project.code} className={`text-[22px] ${linkStyle}`}>
                  {project.name}
                </a>
                <p className="mt-1.5 text-ice-muted">{project.text}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
