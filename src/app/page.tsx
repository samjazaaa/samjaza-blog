import Education from "./components/Education";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import MainSection from "./components/MainSection";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import ThemeSwitch from "./components/ThemeSwitch";

export default function Home() {
  return (
    <>
      <main className="grid max-w-7xl gap-12 py-16 sm:p-8 md:grid-cols-6 md:p-16 xl:gap-24">
        <div className="space-y-6 md:col-span-2">
          <Hero />
          <MainSection title="About">
            <p className="text-pretty text-sm text-light-text-muted dark:text-dark-text-muted">
              Currently this is just some placeholder text. It describes what I
              do or something like that. Also it contains more text that fills
              up this empty space until I know what I want to type here.
            </p>
          </MainSection>
          <ThemeSwitch />
        </div>
        <div className="space-y-12 md:col-span-4">
          <Experience />
          <Projects />
          <Skills />
          <Education />
        </div>
      </main>
    </>
  );
}
