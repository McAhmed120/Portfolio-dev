"use client";

import React, { useEffect, useState, createContext, useContext } from "react";

type Theme = "light" | "dark";

type ThemeContextProviderProps = {
  children: React.ReactNode;
};

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export default function ThemeContextProvider({
  children,
}: ThemeContextProviderProps) {
  // Force the app to dark mode only.
  const [theme, setTheme] = useState<Theme>("dark");

  const toggleTheme = () => {
    // No-op: we intentionally keep the app in dark mode only.
    // Keep the function so components using the context won't break.
    window.localStorage.setItem("theme", "dark");
    setTheme("dark");
    if (!document.documentElement.classList.contains("dark")) {
      document.documentElement.classList.add("dark");
    }
  };

  useEffect(() => {
    // Always enable dark mode regardless of stored preference or OS setting.
    window.localStorage.setItem("theme", "dark");
    setTheme("dark");
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (context === null) {
    throw new Error("useTheme must be used within a ThemeContextProvider");
  }

  return context;
}
