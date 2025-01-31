import React, { FC } from "react";
import MainSection from "./MainSection";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import {
  SiReact,
  SiTailwindcss,
  SiPython,
  SiDjango,
  SiMysql,
  SiGit,
  SiHtml5,
  SiCss3,
} from "@icons-pack/react-simple-icons";

interface ExperienceProps {
  className?: string;
}

type Work = {
  name: string;
  position: string;
  location: string;
  location_type: string;
  url?: string;
  startDate: string;
  endDate?: string;
  summary: string | string[];
  highlights: string[];
  responsabilities?: string[];
  achievements?: string[];
  skills?: { name: string; Icon?: React.ReactElement }[];
};

const Experience: FC<ExperienceProps> = ({ className = "" }) => {
  const work: Work[] = [
    {
      name: "Tech Startup",
      position: "Junior Web Developer",
      location_type: "On site",
      location: "Auckland, New Zealand",
      url: "https://techstartup.com",
      startDate: "2024-01-01",
      summary:
        "Developing and maintaining web applications using JavaScript, HTML, and CSS. Collaborating with the team to implement new features and fix bugs.",
      highlights: ["Improved website performance by optimizing code"],
      responsabilities: [
        "Collaborated with senior developers to design and implement web applications using modern JavaScript frameworks.",
        "Assisted in debugging and optimizing front-end code to ensure smooth user experiences.",
        "Participated in code reviews and contributed to improving coding standards within the team.",
      ],
      achievements: [
        "Developing and maintaining web applications using JavaScript, HTML, and CSS. Collaborating with the team to implement new features and fix bugs.",
      ],
      skills: [
        { name: "React", Icon: <SiReact size={16} /> },
        { name: "Tailwind", Icon: <SiTailwindcss size={16} /> },
        { name: "GitHub", Icon: <Github size={16} /> },
      ],
    },
    {
      name: "Innovative Solutions",
      position: "Junior Software Developer",
      location_type: "Hybrid",
      location: "Wellington, New Zealand",
      url: "https://innovativesolutions.com",
      startDate: "2022-06-01",
      endDate: "2023-06-01",
      summary:
        "Assisting in the development and maintenance of software applications using Python and Django. Collaborating with cross-functional teams to ensure quality and timely delivery of software solutions.",
      highlights: [
        "Contributed to a major project that streamlined internal workflows, improving efficiency by 30%",
      ],
      responsabilities: [
        "Developed and maintained backend services using Python and Django.",
        "Worked closely with front-end developers to integrate user-facing elements with server-side logic.",
        "Participated in daily stand-ups and bi-weekly sprint planning meetings to ensure alignment with project goals.",
      ],
      achievements: [
        "Successfully implemented a feature that enhanced user authentication, improving security measures.",
      ],
      skills: [
        { name: "Python", Icon: <SiPython size={16} /> },
        { name: "Django", Icon: <SiDjango size={16} /> },
        { name: "SQL", Icon: <SiMysql size={16} /> },
        { name: "Git", Icon: <SiGit size={16} /> },
      ],
    },
    {
      name: "Web Agency",
      position: "Intern Web Developer",
      location_type: "Remote",
      location: "Sydney, Australia",
      startDate: "2022-06-01",
      endDate: "2022-12-01",
      summary:
        "Assisted in developing client websites and applications. Gained hands-on experience with front-end and back-end technologies.",
      highlights: ["Completed several client projects successfully"],
      skills: [
        { name: "HTML", Icon: <SiHtml5 size={16} /> },
        { name: "CSS", Icon: <SiCss3 size={16} /> },
      ],
    },
  ];

  return (
    <MainSection title="Experience" className={className}>
      <ul className="flex flex-col">
        {work.map(
          ({
            name,
            startDate,
            endDate,
            position,
            summary,
            responsabilities,
            achievements,
            url,
            skills,
            location,
            location_type,
          }) => {
            const startYear = new Date(startDate).getFullYear();
            const endYear =
              endDate !== undefined
                ? new Date(endDate).getFullYear()
                : "Present";

            return (
              <li className="relative" key={name}>
                <div className="group relative grid pb-1 transition-all sm:grid-cols-12 sm:gap-8 md:gap-6 lg:hover:!opacity-100">
                  <header className="relative mt-1 text-xs font-semibold sm:col-span-2">
                    <time dateTime={startDate}>{startYear}</time> -{" "}
                    <time dateTime={endDate}>{endYear}</time>
                  </header>
                  <div className="relative flex flex-col pb-6 before:absolute before:-ml-6 before:mt-2 before:h-full before:w-px before:bg-light-muted sm:col-span-10 before:dark:bg-dark-muted">
                    <div className="absolute mt-2 h-2 w-2 -translate-x-[1.71rem] rounded-full bg-light-muted ring ring-light-bg dark:bg-dark-muted dark:ring-dark-bg" />
                    <h3>
                      <div
                        className="group/link inline-flex items-center text-lg leading-tight focus-visible:text-amber-500"
                        aria-label={position + " - " + name}
                      >
                        <span>
                          {position} <span>@</span>{" "}
                          {url ? (
                            <a
                              className="text-light-color dark:text-dark-color"
                              href={url}
                              title={name}
                              target="_blank"
                            >
                              {name}
                            </a>
                          ) : (
                            <span>{name}</span>
                          )}
                          {url && (
                            <span className="inline-block text-light-color dark:text-dark-color">
                              <ArrowUpRight
                                size={16}
                                className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
                                aria-hidden="true"
                              />
                            </span>
                          )}
                        </span>
                      </div>
                    </h3>
                    {(location || location_type) && (
                      <div className="text-xs text-light-text-muted dark:text-dark-text-muted">
                        {location} {location && location_type && "-"}{" "}
                        {location_type}
                      </div>
                    )}
                    <div className="mt-4 flex flex-col gap-4 text-sm">
                      {summary && (
                        <div className="flex flex-col gap-1">
                          <h4>Summary:</h4>
                          <ul className="flex list-disc flex-col gap-2 text-light-text-muted dark:text-dark-text-muted">
                            {Array.isArray(summary) ? (
                              summary.map((item, index) => (
                                <li
                                  className="ml-4 marker:text-light-color dark:marker:text-dark-color"
                                  key={index}
                                >
                                  {item}
                                </li>
                              ))
                            ) : (
                              <li className="ml-4 marker:text-light-color dark:marker:text-dark-color">
                                {summary}
                              </li>
                            )}
                          </ul>
                        </div>
                      )}

                      {(responsabilities || achievements) && (
                        <>
                          <div className="relative flex flex-col gap-4 max-sm:h-auto md:after:absolute md:after:bottom-0 md:after:h-12 md:after:w-full md:after:bg-gradient-to-t md:after:from-light-bg md:after:content-[''] dark:md:after:from-dark-bg dark:md:after:to-dark-bg/0">
                            {responsabilities && (
                              <div className="flex flex-col gap-1">
                                <h4>Responsabilities:</h4>
                                <ul className="flex list-disc flex-col gap-2 text-light-text-muted dark:text-dark-text-muted">
                                  {responsabilities.map(
                                    (responsability, index) => (
                                      <li
                                        className="ml-4 marker:text-light-color dark:marker:text-dark-color"
                                        key={index}
                                      >
                                        {responsability}
                                      </li>
                                    ),
                                  )}
                                </ul>
                              </div>
                            )}
                            {achievements && (
                              <div className="flex flex-col gap-1">
                                <h4>Achievements:</h4>
                                <ul className="flex list-disc flex-col gap-2 text-light-text-muted dark:text-dark-text-muted">
                                  {achievements.map((achievement, index) => (
                                    <li
                                      className="ml-4 marker:text-light-color dark:marker:text-dark-color"
                                      key={index}
                                    >
                                      {achievement}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          <button className="group/more flex w-fit cursor-pointer items-center justify-center gap-1.5 text-xs text-light-text-muted underline transition-all hover:text-light-text dark:text-dark-text-muted dark:hover:text-dark-text">
                            <span>Show more</span>
                            <ChevronDown
                              size={16}
                              className="duration-200 ease-out group-hover/more:translate-y-0.5"
                            />
                          </button>
                        </>
                      )}
                      {skills && (
                        <ul
                          className="flex flex-wrap gap-2"
                          aria-label="Technologies used"
                        >
                          {skills.map((skill, index) => {
                            return (
                              <li
                                key={index}
                                className="flex items-center gap-1 rounded-md border border-solid border-light-color/20 bg-light-button-accent/20 px-2 py-0.5 text-xs text-light-color dark:border-dark-color/20 dark:bg-dark-button-accent/20 dark:text-dark-color"
                              >
                                {skill.Icon && skill.Icon}{" "}
                                <span>{skill.name}</span>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          },
        )}
      </ul>
    </MainSection>
  );
};

export default Experience;
