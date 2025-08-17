import { getIcon } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { FC } from "react";
import cv from "../../cv.json";
import Expandable from "./Expandable";
import MainSection from "./MainSection";
import { Badge } from "./ui/Badge";

interface ExperienceProps {
  className?: string;
}

const Experience: FC<ExperienceProps> = ({ className = "" }) => {
  const work = cv.work;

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
            responsibilities,
            achievements,
            url,
            skills,
            location,
            location_type,
          }) => {
            const startYear = new Date(startDate).getFullYear();
            const endYear = endDate
              ? new Date(endDate).getFullYear()
              : "Present";

            return (
              <li className="relative" key={name}>
                <div className="group relative grid pb-1 transition-all sm:grid-cols-12 sm:gap-8 md:gap-6 lg:hover:!opacity-100">
                  <header className="relative mt-1 text-xs font-semibold sm:col-span-2">
                    <time dateTime={startDate}>{startYear}</time> -{" "}
                    <time dateTime={endDate ?? "Present"}>{endYear}</time>
                  </header>
                  <div className="relative flex flex-col pb-6 before:absolute before:-ml-6 before:mt-2 before:h-full before:w-px before:bg-muted sm:col-span-10">
                    <div className="absolute mt-2 h-2 w-2 -translate-x-[1.71rem] rounded-full bg-muted ring ring-background" />
                    <h3>
                      <div
                        className="group/link inline-flex items-center text-lg leading-tight focus-visible:text-amber-500"
                        aria-label={position + " - " + name}
                      >
                        <span>
                          {position} <span>@</span>{" "}
                          {url ? (
                            <a
                              className="text-accent-foreground"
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
                            <span className="inline-block text-accent-foreground">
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
                      <div className="text-xs text-muted-foreground">
                        {location} {location && location_type && "-"}{" "}
                        {location_type}
                      </div>
                    )}
                    <div className="mt-4 flex flex-col gap-4 text-sm">
                      {summary && (
                        <div className="flex flex-col gap-1">
                          <h4>Summary:</h4>
                          <ul className="flex list-disc flex-col gap-2 text-muted-foreground">
                            {Array.isArray(summary) ? (
                              summary.map((item, index) => (
                                <li
                                  className="ml-4 marker:text-accent-foreground"
                                  key={index}
                                >
                                  {item}
                                </li>
                              ))
                            ) : (
                              <li className="ml-4 marker:text-accent-foreground">
                                {summary}
                              </li>
                            )}
                          </ul>
                        </div>
                      )}

                      {(responsibilities || achievements) && (
                        <Expandable>
                          {responsibilities && (
                            <div className="flex flex-col gap-1">
                              <h4>Responsabilities:</h4>
                              <ul className="flex list-disc flex-col gap-2 text-muted-foreground">
                                {responsibilities.map(
                                  (responsibility, index) => (
                                    <li
                                      className="ml-4 marker:text-accent-foreground"
                                      key={index}
                                    >
                                      {responsibility}
                                    </li>
                                  ),
                                )}
                              </ul>
                            </div>
                          )}
                          {achievements && (
                            <div className="flex flex-col gap-1">
                              <h4>Achievements:</h4>
                              <ul className="flex list-disc flex-col gap-2 text-muted-foreground">
                                {achievements.map((achievement, index) => (
                                  <li
                                    className="ml-4 marker:text-accent-foreground"
                                    key={index}
                                  >
                                    {achievement}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </Expandable>
                      )}
                      {skills && (
                        <ul
                          className="flex flex-wrap gap-2"
                          aria-label="Technologies used"
                        >
                          {skills.map((skill, index) => {
                            const SkillIcon = getIcon(skill);
                            return (
                              <Badge
                                variant="outline"
                                key={index}
                                className="flex items-center gap-1 border-accent-foreground text-accent-foreground"
                              >
                                {SkillIcon && (
                                  <SkillIcon className="h-[16] w-[16]" />
                                )}{" "}
                                <span>{skill}</span>
                              </Badge>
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
