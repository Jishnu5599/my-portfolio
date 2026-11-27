"use client";

import { useEffect, useState } from "react";
import { ArrowUpIcon } from "./icons";
import styles from "./back-to-top.module.css";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let animationFrame = 0;

    const updateVisibility = () => {
      if (animationFrame) {
        return;
      }

      animationFrame = window.requestAnimationFrame(() => {
        setIsVisible(window.scrollY > 560);
        animationFrame = 0;
      });
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button type="button" className={styles.button} onClick={scrollToTop} aria-label="Back to top">
      <ArrowUpIcon />
    </button>
  );
}
