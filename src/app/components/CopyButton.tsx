"use client";
import { Check, Mail } from "lucide-react";
import { FC, useState } from "react";

interface CopyButtonProps {
  content: string;
}

const ContactButton: FC<CopyButtonProps> = ({ content }) => {
  const [copied, setCopied] = useState<Boolean>(false);

  const handleClick = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="relative flex items-center">
      {copied && (
        <div className="absolute left-0 transition-all duration-300 ease-in-out">
          <div className="-mt-1.5 flex h-7 -translate-y-full items-center rounded border-r border-green-500 bg-green-500 px-3 text-xs text-white">
            <span className="text-white">Copied!</span>
            <div className="absolute bottom-0 left-0 inline-block h-full translate-x-full translate-y-5 overflow-hidden">
              <div className="h-3 w-3 origin-center rotate-45 transform border border-transparent bg-green-500" />
            </div>
          </div>
        </div>
      )}
      <button
        onClick={() => handleClick()}
        className="inline-flex size-8 items-center justify-center rounded-md p-1 text-light-color transition-all duration-500 ease-linear hover:bg-light-button-accent hover:text-light-text-inverted dark:text-dark-color dark:hover:bg-dark-button-accent dark:hover:text-dark-text-inverted"
      >
        {copied ? (
          <Check size={16} className="text-green-500" />
        ) : (
          <Mail size={14} />
        )}
      </button>
    </div>
  );
};

export default ContactButton;
