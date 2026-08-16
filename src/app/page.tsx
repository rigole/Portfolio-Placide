import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-deep-ink text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects /> 
      <Contact />
    </main>
  );
}
