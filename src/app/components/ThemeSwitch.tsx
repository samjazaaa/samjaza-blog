"use client";
import { SunMoon } from "lucide-react";
import { FC, useState } from "react";

interface ThemeSwitchProps {}

const ThemeSwitch: FC<ThemeSwitchProps> = ({}) => {
  const systemTheme = "dark"; // TODO window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  const getInitialTheme = () => {
    const stored = null; // TODO localStorage.getItem("theme");

    if (stored !== null) {
      return stored;
    }
    return systemTheme;
  };

  const [currentTheme, setCurrentTheme] = useState<string>(getInitialTheme());

  const changeTheme = (value: string) => {
    setCurrentTheme(value);
    const appliedTheme = value === "system" ? systemTheme : value;
    // TODO this is not working; replace with proper theme provider
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(appliedTheme);
    localStorage.setItem("theme", value);
  };

  return (
    <div className="inline-flex items-center">
      <div className="group/theme flex items-center gap-2">
        <label
          htmlFor="themeSwitch"
          className="flex items-center gap-1 text-sm font-medium leading-6 text-light-text transition-transform ease-in-out group-hover/theme:rotate-45 dark:text-dark-text"
        >
          <SunMoon size={24} />
        </label>
        <select
          id="themeSwitch"
          name="themeSwitch"
          className="block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-light-text ring-1 ring-inset ring-light-muted focus:ring-2 focus:ring-light-color sm:text-sm sm:leading-6 dark:text-dark-text dark:ring-dark-muted dark:focus:ring-dark-color"
          value={currentTheme}
          onChange={(e) => changeTheme(e.target.value)}
        >
          <option value="system">System</option>
          <option value="dark">Dark</option>
          <option value="light">Light</option>
        </select>
      </div>
    </div>
  );
};

export default ThemeSwitch;
