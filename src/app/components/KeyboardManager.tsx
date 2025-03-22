"use client";

import { FC, useEffect, useState } from "react";
import { DialogDescription, DialogTitle } from "./ui/Dialog";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/Command";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface KeyboardManagerProps {}

const KeyboardManager: FC<KeyboardManagerProps> = ({}) => {
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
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
      <CommandDialog open={open} onOpenChange={setOpen}>
        <VisuallyHidden asChild>
          <DialogTitle>Commands</DialogTitle>
        </VisuallyHidden>
        <VisuallyHidden asChild>
          <DialogDescription>
            Commands to perform on the website
          </DialogDescription>
        </VisuallyHidden>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Actions">
            <CommandItem>Print Resume</CommandItem>
            <CommandItem>Do some other stuff</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
};

export default KeyboardManager;
