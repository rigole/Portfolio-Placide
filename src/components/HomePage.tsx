import { ArticlesSection } from "@/components/articles/ArticlesSection";
import { ContactSection } from "@/components/closing/ContactSection";
import { VisitorCards } from "@/components/closing/VisitorCards";
import { LayerSections } from "@/components/story/LayerSections";
import { Story } from "@/components/story/Story";
import { WorkSection } from "@/components/work/WorkSection";
import { dictionaries } from "@/content/dictionary";
import type { Language } from "@/content/languages";

export function HomePage({ language }: { language: Language }) {
  const dictionary = dictionaries[language];

  return (
    <main className="min-h-screen overflow-x-clip bg-night">
      <Story language={language} dictionary={dictionary}>
        <LayerSections layers={dictionary.layers} />
        <WorkSection text={dictionary.work} />
        <ArticlesSection language={language} text={dictionary.articles} />
        <VisitorCards text={dictionary.visitors} />
        <ContactSection title={dictionary.contactTitle} />
      </Story>
    </main>
  );
}
