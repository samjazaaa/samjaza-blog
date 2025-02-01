import React, { FC } from "react";
import MainSection from "./MainSection";
import {
  SiCss3,
  SiFigma,
  SiGit,
  SiGithub,
  SiGitlab,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "@icons-pack/react-simple-icons";

interface SkillsProps {
  className?: string;
}

const Skills: FC<SkillsProps> = ({ className }) => {
  const skills: {
    name: string;
    level: string;
    keywords: string[];
    Icon?: React.ReactElement;
  }[] = [
    {
      name: "Figma",
      level: "Expert",
      keywords: ["Design", "UI"],
      Icon: <SiFigma size={20} />,
    },
    {
      name: "Gitlab",
      level: "Intermediate",
      keywords: ["Version Control", "Collaboration", "Source Code"],
      Icon: <SiGitlab size={20} />,
    },
    {
      name: "HTML",
      level: "Intermediate",
      keywords: ["Web Development", "Frontend"],
      Icon: <SiHtml5 size={20} />,
    },
    {
      name: "CSS",
      level: "Intermediate",
      keywords: ["Web Development", "Frontend", "Responsive Design"],
      Icon: <SiCss3 size={20} />,
    },
    {
      name: "JavaScript",
      level: "Intermediate",
      keywords: ["Web Development", "Frontend", "Backend", "Fullstack"],
      Icon: <SiJavascript size={20} />,
    },
    {
      name: "Tailwind",
      level: "Intermediate",
      keywords: [
        "Web Development",
        "Frontend",
        "CSS Framework",
        "Responsive Design",
      ],
      Icon: <SiTailwindcss size={20} />,
    },
    {
      name: "TypeScript",
      level: "Intermediate",
      keywords: [
        "Web Development",
        "Frontend",
        "Backend",
        "JavaScript Superset",
      ],
      Icon: <SiTypescript size={20} />,
    },
    {
      name: "Node",
      level: "Intermediate",
      keywords: ["Web Development", "Backend", "JavaScript", "Server"],
      Icon: <SiNodedotjs size={20} />,
    },
    {
      name: "MySQL",
      level: "Intermediate",
      keywords: ["Databases", "SQL", "Data Storage", "Backend"],
      Icon: <SiMysql size={20} />,
    },
    {
      name: "Git",
      level: "Intermediate",
      keywords: ["Version Control", "Collaboration", "Source Code"],
      Icon: <SiGit size={20} />,
    },
    {
      name: "GitHub",
      level: "Intermediate",
      keywords: ["Version Control", "Collaboration", "Source Code", "Git"],
      Icon: <SiGithub size={20} />,
    },
    {
      name: "Next.js",
      level: "Beginner",
      keywords: [
        "Web Development",
        "Frontend",
        "React Framework",
        "SSR",
        "Static Generation",
      ],
      Icon: <SiNextdotjs size={20} />,
    },
    {
      name: "React",
      level: "Intermediate",
      keywords: ["Web Development", "Frontend", "JavaScript Library", "UI"],
      Icon: <SiReact size={20} />,
    },
  ];

  return (
    <MainSection title="Skills" className={className}>
      <ul className="inline-flex flex-wrap gap-6">
        {skills.map(({ name, Icon }) => {
          return (
            <li
              key={name}
              className="flex items-center gap-1 rounded-md px-2 py-0.5 text-sm text-light-text-muted dark:text-dark-text-muted"
            >
              {Icon && (
                <span className="text-light-color dark:text-dark-color">
                  {Icon}
                </span>
              )}{" "}
              <span>{name}</span>
            </li>
          );
        })}
      </ul>
    </MainSection>
  );
};

export default Skills;
