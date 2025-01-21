import { FC } from "react";

interface KeyboardManagerProps {}

const KeyboardManager: FC<KeyboardManagerProps> = ({}) => {
  return (
    <div className="w-full text-center fixed bottom-0 p-2 text-xs flex flex-col gap-2 bg-light-button-accent dark:bg-dark-button-accent">
      <div>
        Press{" "}
        <kbd className="rounded-[4px] py-[2px] px-1 bg-light-muted dark:bg-dark-muted">
          Cmd
        </kbd>{" "}
        +{" "}
        <kbd className="rounded-[4px] py-[2px] px-1 bg-light-muted dark:bg-dark-muted">
          K
        </kbd>{" "}
        to open the command palette.
      </div>
    </div>
  );
};

export default KeyboardManager;
