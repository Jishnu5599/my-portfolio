"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "./icons";
import { siteConfig } from "../../lib/portfolio";
import styles from "./site-header.module.css";

type SectionId = "top" | "experience" | "projects" | "contact";

type NavigationItem = {
  label: string;
  section?: SectionId;
  href?: "/about";
};

const navigation: NavigationItem[] = [
  { label: "Home", section: "top" },
  { label: "Experience", section: "experience" },
  { label: "Work", section: "projects" },
  { label: "About", href: "/about" },
  { label: "Contact", section: "contact" },
];

function getHref(item: NavigationItem, pathname: string) {
  if (item.href) {
    return item.href;
  }

  if (item.section === "top") {
    return pathname === "/" ? "#top" : "/";
  }

  return pathname === "/" ? `#${item.section}` : `/#${item.section}`;
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("top");

  useEffect(() => {
    if (pathname !== "/" || !("IntersectionObserver" in window)) {
      return;
    }

    const sections = navigation
      .flatMap((item) => (item.section ? [document.getElementById(item.section)] : []))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio);

        const currentSection = visibleEntries[0]?.target.id as SectionId | undefined;

        if (currentSection) {
          setActiveSection(currentSection);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const isActive = (item: NavigationItem) =>
    item.href ? pathname === item.href : pathname === "/" && activeSection === item.section;

  const handleNavigation = (item: NavigationItem) => {
    if (item.section) {
      setActiveSection(item.section);
    }

    setMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label={`${siteConfig.name} home`}>
          <span className={styles.brandMark} aria-hidden="true">
            {siteConfig.initials}
          </span>
          <span className={styles.brandName}>{siteConfig.name}</span>
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <nav
          id="primary-navigation"
          className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`}
          aria-label="Primary navigation"
        >
          <ul className={styles.navigationList}>
            {navigation.map((item) => {
              const active = isActive(item);

              return (
                <li key={item.label}>
                  <Link
                    className={`${styles.navigationLink} ${active ? styles.navigationLinkActive : ""}`}
                    href={getHref(item, pathname)}
                    aria-current={active ? (item.section ? "location" : "page") : undefined}
                    onClick={() => handleNavigation(item)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
