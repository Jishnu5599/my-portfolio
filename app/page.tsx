import type { Metadata } from "next";
import Link from "next/link";
import CopyEmailButton from "./components/copy-email-button";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  GitHubIcon,
  LinkedInIcon,
} from "./components/icons";
import PageBackground from "./components/page-background";
import ResumeLink from "./components/resume-link";
import SectionHeading from "./components/section-heading";
import {
  contact,
  engineeringFocus,
  experiences,
  projects,
  siteConfig,
} from "../lib/portfolio";
import { siteUrl } from "../lib/site";
import styles from "./page.module.css";

const homeDescription =
  "Senior full stack and backend software engineer specializing in Java, Spring Boot, distributed systems, AWS cloud infrastructure, and AI-enabled applications.";

export const metadata: Metadata = {
  title: "Senior Full Stack & Backend Engineer",
  description: homeDescription,
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    url: `${siteUrl}/`,
    title: `${siteConfig.name} | Senior Full Stack & Backend Engineer`,
    description: homeDescription,
    images: [`${siteUrl}/Me_Vegas.webp`],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Senior Full Stack & Backend Engineer`,
    description: homeDescription,
    images: [`${siteUrl}/Me_Vegas.webp`],
  },
};

export default function Home() {
  return (
    <main id="main-content" className={styles.page}>
      <PageBackground />

      <section id="top" className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <p className={styles.eyebrow}>{siteConfig.role}</p>
              <h1 id="hero-title" className={styles.heroTitle}>
                Engineering resilient systems for complex, high-stakes work.
              </h1>
              <p className={styles.heroLead}>
                I design and build enterprise-grade Java platforms, AI-enabled microservices,
                and modern full-stack applications with a focus on scalable architecture,
                secure APIs, and long-term maintainability.
              </p>

              <div className={styles.heroActions}>
                <a className={`${styles.button} ${styles.buttonPrimary}`} href="#experience">
                  Explore experience
                  <ArrowRightIcon className={styles.buttonIcon} />
                </a>
                <Link className={`${styles.button} ${styles.buttonSecondary}`} href="/about">
                  About me
                </Link>
                <ResumeLink href={siteConfig.resumeHref} />
              </div>

              <p className={styles.heroAvailability}>
                Open to senior backend and full-stack roles solving real-world problems at scale.
              </p>
            </div>

            <aside className={styles.heroPanel} aria-labelledby="engineering-focus-title">
              <div className={styles.heroPanelHeader}>
                <span className={styles.statusDot} aria-hidden="true" />
                <span>Engineering focus</span>
              </div>
              <h2 id="engineering-focus-title" className={styles.heroPanelTitle}>
                The foundations behind dependable digital products.
              </h2>
              <ul className={styles.heroPanelList}>
                {engineeringFocus.map((focus) => (
                  <li key={focus.title}>
                    <span className={styles.heroPanelNumber}>{focus.number}</span>
                    <span>{focus.title}</span>
                    <ArrowUpRightIcon className={styles.heroPanelIcon} />
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="capabilities-title">
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Capabilities"
            title="Backend depth, full-stack range, and production awareness."
            description="A practical engineering toolkit for designing services that are secure, observable, and built to evolve."
            id="capabilities-title"
          />

          <div className={styles.focusGrid}>
            {engineeringFocus.map((focus) => (
              <article className={styles.focusCard} key={focus.title}>
                <p className={styles.focusNumber}>{focus.number}</p>
                <h3>{focus.title}</h3>
                <p>{focus.description}</p>
                <ul className={styles.tagList} aria-label={`${focus.title} technologies`}>
                  {focus.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        className={`${styles.section} ${styles.experienceSection}`}
        aria-labelledby="experience-title"
      >
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Experience"
            title="Enterprise systems and cloud-native platforms."
            description="A career centered on modernizing platforms, designing reliable services, and supporting meaningful business workflows."
            id="experience-title"
          />

          <ol className={styles.timeline}>
            {experiences.map((experience) => (
              <li className={styles.timelineItem} key={`${experience.company}-${experience.period}`}>
                <article className={styles.experienceCard}>
                  <div className={styles.experienceMeta}>
                    <p>{experience.period}</p>
                    {experience.location ? <span>{experience.location}</span> : null}
                  </div>
                  <div className={styles.experienceBody}>
                    <p className={styles.company}>{experience.company}</p>
                    <h3>{experience.role}</h3>
                    <p>{experience.description}</p>
                    <ul className={styles.tagList} aria-label={`${experience.company} technologies`}>
                      {experience.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="projects" className={styles.section} aria-labelledby="projects-title">
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Selected work"
            title="Representative systems, designed around real constraints."
            description="A concise view of the kinds of architecture, integrations, and product surfaces I build."
            id="projects-title"
          />

          <div className={styles.projectsGrid}>
            {projects.map((project) => (
              <article className={styles.projectCard} key={project.title}>
                <p className={styles.projectCategory}>{project.category}</p>
                <h3>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                <ul className={styles.projectHighlights}>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>
                      <CheckIcon aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <ul className={styles.tagList} aria-label={`${project.title} technologies`}>
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                {project.githubUrl || project.demoUrl ? (
                  <div className={styles.projectLinks}>
                    {project.githubUrl ? (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer">
                        Source <ArrowUpRightIcon />
                        <span className="srOnly">(opens in a new tab)</span>
                      </a>
                    ) : null}
                    {project.demoUrl ? (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer">
                        Live demo <ArrowUpRightIcon />
                        <span className="srOnly">(opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className={`${styles.section} ${styles.contactSection}`} aria-labelledby="contact-title">
        <div className={styles.container}>
          <div className={styles.contactCard}>
            <div>
              <p className={styles.eyebrow}>Let’s connect</p>
              <h2 id="contact-title" className={styles.contactTitle}>
                Let&apos;s build intelligent, dependable systems.
              </h2>
              <p className={styles.contactDescription}>
                I&apos;m interested in senior backend or full-stack roles where cloud-native and AI-driven approaches can solve complex problems with care.
              </p>
            </div>

            <div className={styles.contactActions}>
              <a className={styles.contactAction} href={contact.linkedinUrl} target="_blank" rel="noreferrer">
                <LinkedInIcon className={styles.contactActionIcon} />
                Connect on LinkedIn
                <ArrowUpRightIcon className={styles.contactArrow} />
                <span className="srOnly">(opens in a new tab)</span>
              </a>
              <a className={styles.contactAction} href={contact.githubUrl} target="_blank" rel="noreferrer">
                <GitHubIcon className={styles.contactActionIcon} />
                View GitHub profile
                <ArrowUpRightIcon className={styles.contactArrow} />
                <span className="srOnly">(opens in a new tab)</span>
              </a>
              {contact.email ? <CopyEmailButton email={contact.email} /> : null}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
