"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Dark mode" : "Light mode"}
      className="flex h-8 items-center gap-1.5 rounded-[8px] border border-hairline bg-card/70 px-2.5 text-[12px] text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary active:scale-[0.98]"
    >
      {isLight ? (
        <>
          <Moon size={14} strokeWidth={1.5} />
          <span className="hidden sm:inline">Dark</span>
        </>
      ) : (
        <>
          <Sun size={14} strokeWidth={1.5} />
          <span className="hidden sm:inline">Light</span>
        </>
      )}
    </button>
  );
}
