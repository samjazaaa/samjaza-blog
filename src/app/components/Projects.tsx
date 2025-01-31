import { FC } from "react";
import MainSection from "./MainSection";
import { ArrowUpRight, Folder } from "lucide-react";
import { SiGit } from "@icons-pack/react-simple-icons";

interface ProjectsProps {
  className?: string;
}

const Projects: FC<ProjectsProps> = ({ className }) => {
  const projects: {
    url: string;
    description: string;
    highlights: string[];
    name: string;
    isActive: boolean;
    github?: string;
  }[] = [
    {
      name: "Personal Portfolio",
      isActive: false,
      description:
        "A personal portfolio website to showcase my projects and skills.",
      highlights: [
        "Built with React and Tailwind CSS",
        "Includes a blog and contact form",
      ],
      url: "https://johndoe.dev",
      github: "https://github.com",
    },
    {
      name: "Weather App",
      isActive: true,
      description:
        "A web application that provides weather information for any location.",
      highlights: [
        "Built with JavaScript and OpenWeatherMap API",
        "Responsive design",
      ],
      url: "https://weatherapp.com",
    },
    {
      name: "Task Manager",
      isActive: true,
      description: "A simple task management app to keep track of daily tasks.",
      highlights: [
        "Built with Node.js and MongoDB",
        "User authentication and CRUD operations",
      ],
      url: "https://taskmanager.com",
      github: "https://github.com",
    },
    {
      name: "E-commerce Site",
      isActive: false,
      description:
        "An online store built with Next.js and Stripe for payment processing.",
      highlights: [
        "Product management and shopping cart functionality",
        "Secure payment integration",
      ],
      url: "https://ecommerce.com",
    },
  ];

  return (
    <MainSection title="Projects" className={className}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {projects.map(
          ({ url, description, highlights, name, isActive, github }) => {
            return (
              <div
                key={name}
                role="contentinfo"
                className="grid-span-1 bg-light-button-muted/50 dark:bg-dark-button-muted/50 relative flex flex-col rounded-md p-5 shadow-sm ring-1 ring-light-muted dark:ring-dark-muted"
              >
                <div className="flex items-center justify-between space-x-[10px]">
                  <div className="flex items-center gap-2">
                    <Folder size={16} />
                    <div className="flex items-center gap-2">
                      {isActive ? (
                        <a
                          className="group flex items-center gap-2 text-lg decoration-dotted underline-offset-4 hover:text-light-color hover:underline dark:hover:text-dark-color"
                          href={url}
                          title={name}
                          target="_blank"
                        >
                          {name}
                          <span className="text-light-color transition ease-linear group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-dark-color">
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

                <p className="py-3 text-sm text-light-text dark:text-dark-text">
                  {description}
                </p>
                <ul className="ml-4 mt-1 list-disc space-y-1 text-sm text-light-text-muted dark:text-dark-text-muted">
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
