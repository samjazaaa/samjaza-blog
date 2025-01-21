import { FC } from "react";
import MainSection from "./MainSection";
import Image from "next/image";
import { Globe } from "lucide-react";

interface HeroProps {}

const Hero: FC<HeroProps> = ({}) => {
  const profiles: { network: string; url: string }[] = [];

  // TODO const SOCIAL_ICONS = {};

  return (
    <MainSection>
      <div className="flex flex-col gap-8">
        <figure className="print:hidden w-fit relative">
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
            <div className="relative flex items-center">
              <div>
                <span>Copied!</span>
                <div>
                  <div></div>
                </div>
              </div>
              <button>
                <svg></svg>
                <span>MailSym</span>
              </button>
            </div>
            {profiles.map(({ network, url }) => {
              // TODO const Icon = SOCIAL_ICONS[network];
              const Icon = () => <>Icon</>;

              return (
                <a
                  href={url}
                  title={`Visit Samjaza's profile on ${network}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={network}
                >
                  <Icon />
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
