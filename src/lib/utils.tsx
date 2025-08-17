import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { Box, Github, Linkedin, Twitter } from "lucide-react";
import React from "react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const icons: Record<string, React.ElementType> = {
  LinkedIn: Linkedin,
  X: Twitter,
  GitHub: Github,
  HackTheBox: Box,
};

export function getIcon(name: string) {
  const IconComponent = icons[name];
  if (!IconComponent) return null;
  return IconComponent;
}
