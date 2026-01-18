import { getIcon } from "@/lib/utils";
import { Globe } from "lucide-react";
import Image from "next/image";
import { FC } from "react";
import cv from "../../cv.json";
import CopyButton from "./CopyButton";
import MainSection from "./MainSection";

interface HeroProps {}

const Hero: FC<HeroProps> = ({}) => {
  const personalInfo = cv.personalInfo;
  const profiles = personalInfo.profiles;

  return (
    <MainSection>
      <div className="flex flex-col gap-8">
        <figure className="relative w-fit md:flex md:items-center md:justify-center">
          <Image
            className="rounded-lg bg-black shadow-md shadow-accent"
            src="/samjaza.png"
            width={128}
            height={128}
            alt={personalInfo.name}
          />
          <div className="pointer-events-none absolute -inset-2">
            <div className="absolute -inset-y-8 right-0 w-px bg-accent [mask-image:linear-gradient(to_top,transparent,white_4rem,white_calc(100%-4rem),transparent)]"></div>
            <div className="absolute -inset-y-8 left-0 w-px bg-accent [mask-image:linear-gradient(to_top,transparent,white_4rem,white_calc(100%-4rem),transparent)]"></div>
            <div className="absolute -inset-x-8 bottom-0 h-px bg-accent [mask-image:linear-gradient(to_left,transparent,white_4rem,white_calc(100%-4rem),transparent)]"></div>
            <div className="absolute -inset-x-8 top-0 h-px bg-accent [mask-image:linear-gradient(to_left,transparent,white_4rem,white_calc(100%-4rem),transparent)]"></div>
          </div>
        </figure>
        <div className="flex flex-col gap-1 pr-8">
          <h1 className="text-4xl font-bold">{personalInfo.name}</h1>
          <h2 className="text-balance text-base text-muted-foreground">
            {personalInfo.position}
          </h2>
          <div className="flex items-center gap-2 pt-2 text-sm text-muted-foreground">
            <Globe size={12} />
            {personalInfo.location.city}, {personalInfo.location.country}
          </div>
          <footer className="mt-2 flex gap-1 text-sm">
            <CopyButton content={personalInfo.email} />
            {profiles.map((profile) => {
              const ProfileIcon = getIcon(profile.network);
              return (
                <a
                  href={profile.url}
                  title={`Visit ${personalInfo.name}'s profile on ${profile.network}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={profile.network}
                  className="inline-flex size-8 items-center justify-center rounded-md p-1 text-accent-foreground transition-all duration-500 ease-linear hover:bg-accent hover:text-white"
                >
                  {ProfileIcon && <ProfileIcon className="w-[14]" />}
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
