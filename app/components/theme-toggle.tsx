"use client";

import { useEffect } from "react";
import styles from "../page.module.css";

type Theme = "dark" | "light";

function getPreferredTheme(): Theme {
  try {
    const storedTheme = window.localStorage.getItem("theme");

    if (storedTheme === "dark" || storedTheme === "light") {
      return storedTheme;
    }
  } catch {
    // Storage can be unavailable in privacy-restricted browser contexts.
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function setDocumentTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export default function ThemeToggle() {
  useEffect(() => {
    const currentTheme = document.documentElement.dataset.theme;

    // The inline layout script normally sets this before paint. This keeps the
    // control functional if that script is unavailable or delayed.
    if (currentTheme !== "dark" && currentTheme !== "light") {
      setDocumentTheme(getPreferredTheme());
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";

    setDocumentTheme(nextTheme);

    try {
      window.localStorage.setItem("theme", nextTheme);
    } catch {
      // The selected theme still applies for this visit when storage is blocked.
    }
  };

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label="Toggle color theme"
    >
      <span className={styles.themeToDark} aria-hidden="true">
        🌙 Dark
      </span>
      <span className={styles.themeToLight} aria-hidden="true">
        ☀️ Light
      </span>
    </button>
  );
}
