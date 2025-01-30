import React, { FC } from "react";
import MainSection from "./MainSection";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";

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
        { name: "React", Icon: <div /> },
        { name: "Tailwind", Icon: <div /> },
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
        { name: "Python", Icon: <div /> },
        { name: "Django", Icon: <div /> },
        { name: "SQL", Icon: <div /> },
        { name: "Git", Icon: <div /> },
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
        { name: "HTML", Icon: <div /> },
        { name: "CSS", Icon: <div /> },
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
                  <div className="relative flex flex-col pb-6 before:-ml-6 sm:col-span-10 before:w-px before:absolute before:bg-light-muted before:dark:bg-dark-muted before:h-full before:mt-2">
                    <div className="absolute w-2 h-2 bg-light-muted dark:bg-dark-muted rounded-full mt-2 -translate-x-[1.71rem] ring ring-light-bg dark:ring-dark-bg" />
                    <h3>
                      <div
                        className="inline-flex items-center text-lg leading-tight group/link focus-visible:text-amber-500"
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
                                className="inline-block w-4 h-4 ml-1 transition-transform translate-y-px shrink-0 group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
                                aria-hidden="true"
                              />
                            </span>
                          )}
                        </span>
                      </div>
                    </h3>
                    {(location || location_type) && (
                      <div>
                        {location} {location && location_type && "-"}{" "}
                        {location_type}
                      </div>
                    )}
                    <div className="mt-4 flex flex-col gap-4 text-sm">
                      {summary && (
                        <div className="flex flex-col gap-1">
                          <h4>Summary:</h4>
                          <ul className="text-light-text-muted dark:text-dark-text-muted flex flex-col list-disc gap-2">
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
                          <div className="md:after:from-light-bg dark:md:after:from-dark-bg dark:md:after:to-dark-bg/0 flex relative flex-col max-sm:h-auto gap-4 md:after:bg-gradient-to-t md:after:absolute md:after:bottom-0 md:after:w-full md:after:h-12 md:after:content-['']">
                            {responsabilities && (
                              <div className="flex flex-col gap-1">
                                <h4>Responsabilities:</h4>
                                <ul className="text-light-text-muted dark:text-dark-text-muted flex list-disc flex-col gap-2">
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
                                <ul className="text-light-text-muted dark:text-dark-text-muted flex list-disc flex-col gap-2">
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

                          <button className="group/more w-fit cursor-pointer items-center justify-center gap-1.5 text-xs underline text-light-text-muted dark:text-dark-text-muted transition-all flex hover:text-light-text dark:hover:text-dark-text">
                            <span>Show more</span>
                            <ChevronDown
                              size={16}
                              className="group-hover/more:translate-y-0.5 duration-200 ease-out"
                            />
                          </button>

                          <ul
                            className="flex flex-wrap gap-2"
                            aria-label="Technologies used"
                          >
                            {skills &&
                              skills.map((skill, index) => {
                                return (
                                  <li
                                    key={index}
                                    className="bg-light-button-accent/20 dark:bg-dark-button-accent/20 border-light-color/20 dark:border-dark-color/20 text-light-color dark:text-dark-color flex gap-1 items-center border-solid border rounded-md px-2 py-0.5 text-xs"
                                  >
                                    {skill.Icon && skill.Icon}{" "}
                                    <span>{skill.name}</span>
                                  </li>
                                );
                              })}
                          </ul>
                        </>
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
