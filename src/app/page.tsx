import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { Education } from "@/components/portfolio/Education";
import { Experience } from "@/components/portfolio/Experience";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";

export default function Home() {
  return (
    <div className="relative isolate min-h-svh overflow-x-hidden bg-[var(--background)] text-[var(--foreground)]">
      <div className="pointer-events-none absolute -left-[20%] top-[18%] h-[42rem] w-[42rem] rounded-full bg-emerald-500/10 blur-[100px] animate-blob-slow" />
      <div className="pointer-events-none absolute -right-[15%] top-[52%] h-[36rem] w-[36rem] rounded-full bg-cyan-500/10 blur-[90px] animate-blob-slow [animation-delay:-9s]" />
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
    </div>
  );
}
