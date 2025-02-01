import { FC } from "react";
import MainSection from "./MainSection";
import { GraduationCap, ScrollText } from "lucide-react";

interface EducationProps {
  className?: string;
}

const Education: FC<EducationProps> = ({ className }) => {
  const education: {
    institution: string;
    url: string;
    area: string;
    studyType: string;
    startDate: string;
    endDate: string;
    score: string;
    courses: string[];
  }[] = [
    {
      institution: "State University",
      url: "https://stateuniversity.edu",
      area: "Computer Science",
      studyType: "Bachelor",
      startDate: "2018-09-01",
      endDate: "2022-05-01",
      score: "3.8",
      courses: [
        "CS101 - Introduction to Computer Science",
        "CS102 - Data Structures",
      ],
    },
    {
      institution: "Tech Institute",
      url: "https://techinstitute.edu",
      area: "Software Engineering",
      studyType: "Master",
      startDate: "2020-09-01",
      endDate: "2022-12-01",
      score: "3.9",
      courses: [
        "SE201 - Advanced Software Development",
        "SE202 - Software Architecture and Design",
      ],
    },
    {
      institution: "City College",
      url: "https://citycollege.edu",
      area: "Information Technology",
      studyType: "Associate Degree",
      startDate: "2017-01-01",
      endDate: "2019-12-01",
      score: "3.7",
      courses: [
        "IT101 - Networking Fundamentals",
        "IT102 - Database Management Systems",
      ],
    },
  ];

  const certificates: {
    name: string;
    date: string;
    issuer: string;
    url: string;
  }[] = [
    {
      name: "Full Stack Web Development",
      date: "2023-05-01",
      issuer: "Online University",
      url: "https://onlineuniversity.com/certificates/fullstack",
    },
  ];

  return (
    <MainSection title="Education" className={className}>
      <ul className="space-y-4 py-3">
        {education.map(
          ({ institution, startDate, endDate, area, url }, index) => {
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
                      className="group flex items-center gap-2 decoration-dotted underline-offset-4 hover:text-light-color hover:underline dark:hover:text-dark-color"
                    >
                      {institution}
                    </a>
                  </h3>
                  <div className="text-sm text-light-text-muted dark:text-dark-text-muted">
                    {area}
                  </div>
                  <time className="right-0 top-0 text-xs text-light-text-muted md:absolute md:block dark:text-dark-text-muted">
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
                        className="group flex items-center gap-2 text-light-text decoration-dotted underline-offset-4 hover:text-light-color hover:underline dark:text-dark-text dark:hover:text-dark-color"
                      >
                        {name}
                      </a>
                    </h3>
                    <div className="text-sm text-light-text-muted dark:text-dark-text-muted">
                      {issuer}
                    </div>
                    <time className="right-0 top-0 text-xs text-light-text-muted md:absolute md:block dark:text-dark-text-muted">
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
