import { Github, Globe, Linkedin, Twitter, Box } from "lucide-react";
import Image from "next/image";
import React, { FC } from "react";
import CopyButton from "./CopyButton";
import MainSection from "./MainSection";

interface HeroProps {}

const Hero: FC<HeroProps> = ({}) => {
  const profiles: {
    network: string;
    username?: string;
    url: string;
    Icon: React.ReactElement;
  }[] = [
    {
      network: "LinkedIn",
      url: "https://www.linkedin.com/in/felix-kn%C3%B6rr-99418b212/",
      Icon: <Linkedin size={14} />,
    },
    {
      network: "X",
      username: "Samjazaaa",
      url: "https://x.com/Samjazaaa",
      Icon: <Twitter size={14} />,
    },
    {
      network: "GitHub",
      username: "samjazaaa",
      url: "https://github.com/samjazaaa",
      Icon: <Github size={14} />,
    },
    {
      network: "HackTheBox",
      username: "Samjaza",
      url: "https://app.hackthebox.com/profile/990637",
      Icon: <Box size={14} />,
    },
  ];

  return (
    <MainSection>
      <div className="flex flex-col gap-8">
        <figure className="w-fit relative md:flex md:items-center md:justify-center">
          <Image
            className="shadow-lg shadow-skin-hues"
            src="/samjaza.png"
            width={128}
            height={128}
            alt="Samjaza"
          />
          <div className="pointer-events-none absolute -inset-2">
            <div className="absolute -inset-y-8 right-0 w-px bg-light-color/50 dark:bg-dark-color/50 [mask-image:linear-gradient(to_top,transparent,white_4rem,white_calc(100%-4rem),transparent)]"></div>
            <div className="absolute -inset-y-8 left-0 w-px bg-light-color/50 dark:bg-dark-color/50 [mask-image:linear-gradient(to_top,transparent,white_4rem,white_calc(100%-4rem),transparent)]"></div>
            <div className="absolute -inset-x-8 bottom-0 h-px bg-light-color/50 dark:bg-dark-color/50 [mask-image:linear-gradient(to_left,transparent,white_4rem,white_calc(100%-4rem),transparent)]"></div>
            <div className="absolute -inset-x-8 top-0 h-px bg-light-color/50 dark:bg-dark-color/50 [mask-image:linear-gradient(to_left,transparent,white_4rem,white_calc(100%-4rem),transparent)]"></div>
          </div>
        </figure>
        <div className="flex flex-col gap-1 pr-8">
          <h1 className="text-4xl font-bold">Felix | Samjaza</h1>
          <h2 className="text-balance text-base text-light-text-muted dark:text-dark-text-muted">
            Professional Amateur
          </h2>
          <div className="flex items-center gap-2 pt-2 text-sm text-light-text-muted dark:text-dark-text-muted">
            <Globe size={12} />
            Erlangen, Germany
          </div>
          <footer className="mt-2 flex gap-1 text-sm">
            <CopyButton content="foo@bar.com" />
            {profiles.map(({ network, url, Icon }) => {
              return (
                <a
                  href={url}
                  title={`Visit Samjaza's profile on ${network}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={network}
                  className="inline-flex size-8 items-center justify-center rounded-md p-1 transition-all duration-500 ease-linear text-light-color dark:text-dark-color hover:text-light-text-inverted dark:hover:text-dark-text-inverted hover:bg-light-button-accent dark:hover:bg-dark-button-accent"
                >
                  {Icon}
                </a>
              );
            })}
          </footer>
        </div>
      </div>
    </MainSection>
  );
};

export default Hero;
