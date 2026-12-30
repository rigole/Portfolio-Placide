import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { LayerSections } from "@/components/story/LayerSections";
import { Story } from "@/components/story/Story";
import { dictionaries } from "@/content/dictionary";
import type { Language } from "@/content/languages";

export function HomePage({ language }: { language: Language }) {
  const dictionary = dictionaries[language];

  return (
    <main className="min-h-screen overflow-x-clip bg-deep-ink text-foreground">
      <Story language={language} dictionary={dictionary}>
        <LayerSections layers={dictionary.layers} />
      </Story>
      {/* Not redesigned yet: still in English on both pages. */}
      <div lang="en">
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}
