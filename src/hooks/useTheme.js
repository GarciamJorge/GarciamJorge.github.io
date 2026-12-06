import { useEffect, useState } from "react";

// The inline script in index.html already picked a theme before React
// loaded (saved choice first, then the visitor's system setting).
// This hook starts from that value and saves any change the visitor makes.
export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked (private mode, strict settings).
      // The toggle still works for this visit.
    }
  }

  return { theme, toggleTheme };
}
