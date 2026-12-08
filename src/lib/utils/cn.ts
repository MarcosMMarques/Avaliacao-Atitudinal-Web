import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "ethos-3xs",
        "ethos-2xs",
        "ethos-xs",
        "ethos-sm",
        "ethos-base",
        "ethos-lg",
        "ethos-title",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
