import { getIcon } from "@/lib/utils";
import { FC } from "react";
import cv from "../../cv.json";
import MainSection from "./MainSection";

interface SkillsProps {
  className?: string;
}

const Skills: FC<SkillsProps> = ({ className }) => {
  const skills = cv.skills;

  return (
    <MainSection title="Skills" className={className}>
      <ul className="inline-flex flex-wrap gap-6">
        {skills.map(({ name, level, keywords }) => {
          const SkillIcon = getIcon(name);
          return (
            <li
              key={name}
              className="flex items-center gap-1 rounded-md px-2 py-0.5 text-sm text-muted-foreground"
            >
              {SkillIcon && (
                <SkillIcon className="h-[20] w-[20] text-accent-foreground" />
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
