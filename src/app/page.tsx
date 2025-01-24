import Hero from "./components/Hero";
import MainSection from "./components/MainSection";
import ThemeSwitch from "./components/ThemeSwitch";

export default function Home() {
  return (
    <>
      <main className="grid max-w-7xl gap-12 sm:p-8 py-16 md:grid-cols-6 md:p-16 xl:gap-24">
        <div className="space-y-6 md:col-span-2">
          <Hero />
          <MainSection title="About">
            <p className="text-sm text-light-text-muted dark:text-dark-text-muted text-pretty">
              Currently this is just some placeholder text. It describes what I
              do or something like that. Also it contains more text that fills
              up this empty space until I know what I want to type here.
            </p>
          </MainSection>
          <ThemeSwitch />
        </div>
        <div className="space-y-12 md:col-span-4">
          <p>Experience</p>
          <p>Projects</p>
          <p>Skills</p>
          <p>Education</p>
        </div>
        <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
          My Portfolio
        </h1>
        {/* 
        <p className="mb-4">
          {`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.`}
        </p>
        <div className="my-8">
          <BlogPosts />
        </div>
        */}
      </main>
    </>
  );
}
