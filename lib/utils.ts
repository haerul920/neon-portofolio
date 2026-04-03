import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const CATEGORY_COLORS: Record<string, string> = {
  Tech: "cyan",
  Tutorial: "blue",
  Life: "green",
  Coding: "purple",
  Design: "pink",
  Career: "orange",
  Other: "yellow",
};
