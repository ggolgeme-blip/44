import { useState, useEffect, createContext, useContext } from "react";

export type Theme =
  | "dark"
  | "dark-purple"
  | "dark-blue"
  | "dark-green"
  | "dark-red"
  | "dark-orange"
  | "dark-teal"
  | "light-purple"
  | "light-blue"
  | "light-green"
  | "light-pink"
  | "minecraft"
  | "neon-cyber"
  | "frostpunk"
  | "dark-fantasy"
  | "japanese";

interface ThemeContextProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

const STORAGE_KEY = "wireon-theme";
const USER_SET_KEY = "wireon-theme-user-set";
const FROSTPUNK_AUTO_KEY = "wireon-frostpunk-auto";

function isFrostpunkSeason() {
  const m = new Date().getMonth(); // 0..11
  return m === 11 || m === 0 || m === 1; // Dec / Jan / Feb
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark-purple";
    const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
    const userSet = localStorage.getItem(USER_SET_KEY) === "1";

    if (isFrostpunkSeason() && !userSet) {
      localStorage.setItem(FROSTPUNK_AUTO_KEY, "1");
      return "frostpunk";
    }

    if (stored) return stored;

    if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light-purple";
    }
    return "dark-purple";
  });

  function setTheme(next: Theme) {
    try {
      localStorage.setItem(USER_SET_KEY, "1");
      localStorage.removeItem(FROSTPUNK_AUTO_KEY);
    } catch {}
    setThemeState(next);
  }

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem(STORAGE_KEY, theme); } catch {}

    const isLight = theme.startsWith("light") || theme === "japanese";
    if (isLight) {
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
