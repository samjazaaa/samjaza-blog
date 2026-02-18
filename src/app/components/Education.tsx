import { FC } from "react";
import MainSection from "./MainSection";
import { GraduationCap, ScrollText } from "lucide-react";
import cv from "../../cv.json";

interface EducationProps {
  className?: string;
}

const Education: FC<EducationProps> = ({ className }) => {
  const education = cv.education;
  const certificates = cv.certificates;

  return (
    <MainSection title="Education" className={className}>
      <ul className="space-y-4 py-3">
        {education.map(
          (
            { institution, startDate, endDate, area, studyType, url },
            index,
          ) => {
            const startYear = new Date(startDate).getFullYear();
            const endYear = new Date(endDate).getFullYear();
            const years = `${startYear} - ${endYear}`;

            return (
              <div key={index} className="flex items-baseline">
                <GraduationCap
                  size={20}
                  className="mr-2 hidden self-start md:inline-block"
                />
                <div className="relative w-full items-baseline justify-between gap-2">
                  <h3 className="mr-6 items-baseline gap-x-2 gap-y-0.5 font-medium">
                    <a
                      href={url}
                      target="_blank"
                      className="group flex items-center gap-2 decoration-dotted underline-offset-4 hover:text-accent-foreground hover:underline"
                    >
                      {institution}
                    </a>
                  </h3>
                  <div className="text-sm text-muted-foreground">
                    {studyType} {area}
                  </div>
                  <time className="right-0 top-0 text-xs text-muted-foreground md:absolute md:block">
                    {years}
                  </time>
                </div>
              </div>
            );
          },
        )}
      </ul>

      {certificates.length > 0 && (
        <>
          <h4>Certificates</h4>
          <ul className="space-y-4 py-3">
            {certificates.map(({ name, date, issuer, url }, index) => {
              const certificateYear = new Date(date).getFullYear();

              return (
                <div key={index} className="flex items-baseline">
                  <ScrollText
                    size={20}
                    className="mr-2 hidden self-start md:inline-block"
                  />
                  <div className="relative w-full items-baseline justify-between gap-2">
                    <h3 className="mr-6 items-baseline gap-x-2 gap-y-0.5 font-medium">
                      <a
                        href={url}
                        target="_blank"
                        className="group flex items-center gap-2 text-foreground decoration-dotted underline-offset-4 hover:text-accent-foreground hover:underline"
                      >
                        {name}
                      </a>
                    </h3>
                    <div className="text-sm text-muted-foreground">
                      {issuer}
                    </div>
                    <time className="right-0 top-0 text-xs text-muted-foreground md:absolute md:block">
                      {certificateYear}
                    </time>
                  </div>
                </div>
              );
            })}
          </ul>
        </>
      )}
    </MainSection>
  );
};

export default Education;
