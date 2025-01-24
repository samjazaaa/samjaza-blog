import { FC } from "react";

interface MainSectionProps {
  title?: string;
  className?: string;
  children: React.ReactNode;
}

const MainSection: FC<MainSectionProps> = ({
  title,
  className = "",
  children,
}) => {
  // TODO apply optional class names via function
  return (
    <section className={"flex flex-col gap-4" + className}>
      {title && (
        <h3 className="relative flex w-full items-center gap-3 pb-4 text-3xl">
          {title}
        </h3>
      )}
      {children}
    </section>
  );
};

export default MainSection;
