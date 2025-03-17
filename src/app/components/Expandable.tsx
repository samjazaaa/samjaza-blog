"use client";
import { ChevronDown, ChevronUp } from "lucide-react";
import React, { FC, useState } from "react";

interface ExpandableProps {
  children: React.ReactNode;
}

const Expandable: FC<ExpandableProps> = ({ children }) => {
  const [open, setOpen] = useState<boolean>(false);

  const toggleExpand = () => {
    setOpen(!open);
  };

  return (
    <>
      <div
        className={`relative flex flex-col gap-4 max-sm:h-auto md:after:absolute md:after:bottom-0 md:after:h-12 md:after:w-full md:after:bg-gradient-to-t md:after:from-light-bg md:after:content-[''] dark:md:after:from-dark-bg dark:md:after:to-dark-bg/0 ${open ? "after:hidden" : "h-12 overflow-hidden"}`}
      >
        {children}
      </div>
      <button
        className="group/more flex w-fit cursor-pointer items-center justify-center gap-1.5 text-xs text-light-text-muted underline transition-all hover:text-light-text dark:text-dark-text-muted dark:hover:text-dark-text"
        onClick={() => toggleExpand()}
      >
        {open ? (
          <>
            <span>Show less</span>
            <ChevronUp
              size={16}
              className="duration-200 ease-out group-hover/more:translate-y-0.5"
            />
          </>
        ) : (
          <>
            <span>Show more</span>
            <ChevronDown
              size={16}
              className="duration-200 ease-out group-hover/more:translate-y-0.5"
            />
          </>
        )}
      </button>
    </>
  );
};

export default Expandable;
