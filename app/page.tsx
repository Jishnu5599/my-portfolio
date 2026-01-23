"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  // Initialize theme correctly
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const shouldBeDark = stored === "dark" || (!stored && prefersDark);

    document.documentElement.dataset.theme = shouldBeDark ? "dark" : "light";
    setIsDark(shouldBeDark);
  }, []);

  // Scroll-based reveal
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Toggle theme (DOM = source of truth)
  const toggleTheme = () => {
    const currentlyDark =
      document.documentElement.dataset.theme === "dark";

    const next = !currentlyDark;

    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  };

  return (
    <main className={styles.page}>
      {/* THEME TOGGLE */}
      <button className={styles.toggle} onClick={toggleTheme}>
        {isDark ? "☀️ Light" : "🌙 Dark"}
      </button>

      {/* BACKDROP */}
      <div className={styles.grid} />
      <div className={styles.glowLeft} />
      <div className={styles.glowRight} />

      {/* HERO */}
<section
  className={`${styles.section} ${styles.reveal}`}
  data-reveal
>
  <div className={styles.containerLg}>
    <p className={styles.role}>Senior Software Engineer</p>

    <h1 className={styles.name}>Jishnu Vallabhaneni</h1>

    {/* TEXT ONLY inside <p> */}
    <p className={styles.subtitle}>
      I design and build{" "}
      <strong>enterprise-grade backend platforms</strong>, AI-enabled
      microservices, and modern full-stack applications with a strong
      focus on scalability, security, and long-term maintainability.
    </p>

    {/* BUTTON OUTSIDE <p> */}
    <div className={styles.actions}>
      <Link href="/about" className={styles.aboutBtn}>
        About Me →
      </Link>
    </div>
        </div>
      </section>

      {/* EXPERIENCE */}
<section
  className={`${styles.section} ${styles.experience} ${styles.reveal}`}
  data-reveal
>
  <div className={styles.containerMd}>
    <p className={styles.label}>Experience</p>
    <h2 className={styles.heading}>Enterprise systems & cloud-native platforms</h2>

    {/* FANNIE MAE */}
    <div className={styles.block}>
      <p className={styles.meta}>Oct 2024 – Present · Reston, VA</p>
      <h3 className={styles.title}>Senior Software Engineer — Fannie Mae</h3>
      <p className={styles.text}>
        Designing and operating secure, scalable Java and Spring Boot
        microservices supporting mission-critical enterprise platforms.
        Integrated AWS AI services to enable intelligent document processing
        and content analysis workflows.
      </p>
    </div>

    {/* AISD */}
    <div className={styles.block}>
      <p className={styles.meta}>Sep 2023 – Sep 2024 · Austin, TX</p>
      <h3 className={styles.title}>
        Senior Software Engineer — Austin Independent School District
      </h3>
      <p className={styles.text}>
        Led modernization of legacy systems into cloud-native microservices
        using Spring Boot, Kafka, and Angular, deployed through containerized
        CI/CD pipelines on AWS.
      </p>
    </div>

    {/* CUMMINS */}
    <div className={styles.block}>
      <p className={styles.meta}>Apr 2021 – Aug 2023 · Columbus, IN</p>
      <h3 className={styles.title}>Senior Software Developer — Cummins Inc.</h3>
      <p className={styles.text}>
        Built greenfield enterprise applications using React and Spring Boot,
        architecting RESTful APIs and event-driven systems with Kafka and AWS.
      </p>
    </div>

    {/* GOVERNORS STATE UNIVERSITY */}
    <div className={styles.block}>
      <p className={styles.meta}>2019 – 2021</p>
      <h3 className={styles.title}>
        Software Developer — Governors State University
      </h3>
      <p className={styles.text}>
        Built academic and research-focused web applications while gaining
        strong foundations in full-stack development, SDLC practices, and
        backend system design.
      </p>
    </div>

    {/* DELOITTE */}
    <div className={styles.block}>
      <p className={styles.meta}>2018 – 2019</p>
      <h3 className={styles.title}>Software Engineer — Deloitte</h3>
      <p className={styles.text}>
        Developed and maintained enterprise backend services and web
        applications using Java, Spring, REST APIs, and relational databases
        within large-scale consulting engagements.
      </p>
    </div>
  </div>
</section>

      {/* PROJECTS */}
      <section
        className={`${styles.projects} ${styles.reveal}`}
        data-reveal
      >
        <div className={styles.containerLg}>
          <p className={styles.label}>Selected Work</p>
          <h2 className={styles.heading}>Representative systems</h2>

          <div className={styles.cards}>
            <div className={styles.card}>
              <span className={styles.tag}>
                Backend · AI · Event-Driven
              </span>
              <h3 className={styles.cardTitle}>
                AI-Enabled Document Processing Platform
              </h3>
              <p className={styles.text}>
                Designed microservices consuming AWS AI APIs for NLP, document
                extraction, and image analysis. Exposed insights through secure
                REST endpoints with encrypted data pipelines.
              </p>
            </div>

            <div className={styles.card}>
              <span className={`${styles.tag} ${styles.tagCyan}`}>
                Full Stack · Cloud-Native
              </span>
              <h3 className={styles.cardTitle}>
                Enterprise Web Platform
              </h3>
              <p className={styles.text}>
                Built React and Angular SPAs backed by Spring Boot microservices,
                Kafka messaging, and cloud-native CI/CD pipelines. Focused on
                performance, maintainability, and secure API design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        className={`${styles.contact} ${styles.reveal}`}
        data-reveal
      >
        <div className={styles.containerMd}>
          <h2 className={styles.heading}>Let’s build intelligent systems</h2>
          <p className={styles.text}>
            I’m interested in senior backend or full-stack roles where I can
            apply cloud-native and AI-driven approaches to solve complex,
            real-world problems at scale.
          </p>

          <div className={styles.links}>
            <a
              className={styles.link}
              href="https://www.linkedin.com/in/jishnu-vallabhaneni-431513180"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn →
            </a>
            <a
              className={styles.link}
              href="https://github.com/Jishnu5599"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub →
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        © {new Date().getFullYear()} Jishnu Vallabhaneni · Built for scale
      </footer>
    </main>
  );
}
