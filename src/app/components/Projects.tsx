import { FC } from "react";
import MainSection from "./MainSection";
import { ArrowUpRight, Folder } from "lucide-react";
import { SiGit } from "@icons-pack/react-simple-icons";
import cv from "../../cv.json";

interface ProjectsProps {
  className?: string;
}

const Projects: FC<ProjectsProps> = ({ className }) => {
  const projects = cv.projects;

  return (
    <MainSection title="Projects" className={className}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {projects.map(
          ({ url, description, highlights, name, isActive, github }) => {
            return (
              <div
                key={name}
                role="contentinfo"
                className="grid-span-1 relative flex flex-col rounded-md bg-muted/50 p-5 shadow-sm ring-1 ring-muted"
              >
                <div className="flex items-center justify-between space-x-[10px]">
                  <div className="flex items-center gap-2">
                    <Folder size={16} />
                    <div className="flex items-center gap-2">
                      {isActive ? (
                        <a
                          className="group flex items-center gap-2 text-lg decoration-dotted underline-offset-4 hover:text-accent-foreground hover:underline"
                          href={url}
                          title={name}
                          target="_blank"
                        >
                          {name}
                          <span className="text-accent-foreground transition ease-linear group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                            <ArrowUpRight size={16} />
                          </span>
                        </a>
                      ) : (
                        <span>{name}</span>
                      )}
                    </div>
                  </div>

                  {github && (
                    <a
                      href={github}
                      title={`View ${name} on GitHub`}
                      target="_blank"
                      rel="noopener"
                      className="opacity-75 transition-opacity duration-100 hover:opacity-100"
                    >
                      <SiGit size={16} />
                    </a>
                  )}
                </div>

                <p className="py-3 text-sm text-foreground">{description}</p>
                <ul className="ml-4 mt-1 list-disc space-y-1 text-sm text-muted-foreground">
                  {highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
              </div>
            );
          },
        )}
      </div>
    </MainSection>
  );
};

export default Projects;
