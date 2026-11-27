"use client";

import { useEffect } from "react";
import { MoonIcon, SunIcon } from "./icons";
import styles from "./theme-toggle.module.css";

type Theme = "dark" | "light";

function getStoredTheme(): Theme | null {
  try {
    const storedTheme = window.localStorage.getItem("theme");

    if (storedTheme === "dark" || storedTheme === "light") {
      return storedTheme;
    }
  } catch {
    // Storage can be unavailable in privacy-restricted browser contexts.
  }

  return null;
}

function getSystemTheme(): Theme {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getPreferredTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme();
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

    if (!window.matchMedia) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const followSystemTheme = () => {
      if (!getStoredTheme()) {
        setDocumentTheme(mediaQuery.matches ? "dark" : "light");
      }
    };

    mediaQuery.addEventListener("change", followSystemTheme);
    return () => mediaQuery.removeEventListener("change", followSystemTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setDocumentTheme(nextTheme);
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
      title="Toggle color theme"
    >
      <span className={`${styles.label} ${styles.toDark}`}>
        <MoonIcon />
        <span className={styles.labelText}>Dark</span>
      </span>
      <span className={`${styles.label} ${styles.toLight}`}>
        <SunIcon />
        <span className={styles.labelText}>Light</span>
      </span>
    </button>
  );
}
