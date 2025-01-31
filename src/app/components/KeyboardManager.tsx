import { FC } from "react";

interface KeyboardManagerProps {}

const KeyboardManager: FC<KeyboardManagerProps> = ({}) => {
  return (
    <div className="fixed bottom-0 flex w-full flex-col gap-2 bg-light-button-accent p-2 text-center text-xs dark:bg-dark-button-accent">
      <div>
        Press{" "}
        <kbd className="rounded-[4px] bg-light-muted px-1 py-[2px] dark:bg-dark-muted">
          Cmd
        </kbd>{" "}
        +{" "}
        <kbd className="rounded-[4px] bg-light-muted px-1 py-[2px] dark:bg-dark-muted">
          K
        </kbd>{" "}
        to open the command palette.
      </div>
    </div>
  );
};

export default KeyboardManager;
