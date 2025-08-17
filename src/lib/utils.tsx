import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { Box, Github, Linkedin, Twitter } from "lucide-react";
import React from "react";
import {
  SiCss3,
  SiFigma,
  SiGit,
  SiGitlab,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "@icons-pack/react-simple-icons";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const icons: Record<string, React.ElementType> = {
  LinkedIn: Linkedin,
  X: Twitter,
  GitHub: Github,
  HackTheBox: Box,
  React: SiReact,
  Tailwind: SiTailwindcss,
  Python: SiPython,
  SQL: SiMysql,
  Git: SiGit,
  HTML: SiHtml5,
  CSS: SiCss3,
  Figma: SiFigma,
  Gitlab: SiGitlab,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Node: SiNodedotjs,
  MySQL: SiMysql,
  "Next.js": SiNextdotjs,
};

export function getIcon(name: string) {
  const IconComponent = icons[name];
  if (!IconComponent) return null;
  return IconComponent;
}
