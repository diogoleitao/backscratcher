"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { THEME_COOKIE, type Theme } from "./theme.ts";

const CHOICES: [Theme, string][] = [
  ["light", "Light"],
  ["dark", "Dark"],
  ["auto", "Auto"],
];

const ONE_YEAR_S = 60 * 60 * 24 * 365;

// Keeps the choice in a cookie and re-renders the page from the server, so the
// class on <html> only ever comes from the cookie. Setting the class here
// instead would leave React's last committed class behind, and a later refresh
// that sends that same class would not undo a change made in another tab.
export function ThemeToggle({ initial }: { initial: Theme }) {
  const router = useRouter();
  const [theme, setTheme] = useState(initial);
  const choose = (next: Theme) => {
    setTheme(next);
    document.cookie = `${THEME_COOKIE}=${next}; path=/; max-age=${ONE_YEAR_S}; samesite=lax`;
    router.refresh();
  };
  return (
    <div
      role="group"
      aria-label="Theme"
      className="inline-flex rounded-md border border-border bg-canvas p-0.5 text-sm"
    >
      {CHOICES.map(([value, label]) => (
        <button
          key={value}
          type="button"
          aria-pressed={theme === value}
          onClick={() => choose(value)}
          className="cursor-pointer rounded px-3 py-0.5 text-fg-muted hover:text-fg aria-pressed:bg-button-hover aria-pressed:font-medium aria-pressed:text-fg"
        >
          {label}
        </button>
      ))}
    </div>
  );
}
