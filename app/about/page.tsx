import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "../components/icons";
import PageBackground from "../components/page-background";
import SectionHeading from "../components/section-heading";
import {
  certifications,
  education,
  siteConfig,
  skillGroups,
} from "../../lib/portfolio";
import { siteUrl } from "../../lib/site";
import styles from "../page.module.css";

const aboutDescription =
  "Learn about Jishnu Vallabhaneni, a senior software engineer focused on Java, cloud-native systems, distributed architecture, and AI-enabled applications.";

export const metadata: Metadata = {
  title: "About",
  description: aboutDescription,
  alternates: {
    canonical: `${siteUrl}/about/`,
  },
  openGraph: {
    url: `${siteUrl}/about/`,
    title: `About ${siteConfig.name}`,
    description: aboutDescription,
    images: [`${siteUrl}/Me_Vegas.webp`],
  },
  twitter: {
    card: "summary_large_image",
    title: `About ${siteConfig.name}`,
    description: aboutDescription,
    images: [`${siteUrl}/Me_Vegas.webp`],
  },
};

export default function About() {
  return (
    <main id="main-content" className={styles.page}>
        <PageBackground />

        <section id="top" className={styles.aboutHero} aria-labelledby="about-title">
          <div className={styles.container}>
            <div className={styles.aboutHeroGrid}>
              <div className={styles.aboutContent}>
                <p className={styles.eyebrow}>About</p>
                <h1 id="about-title" className={styles.aboutTitle}>
                  A systems-minded engineer who enjoys making complex work dependable.
                </h1>
                <div className={styles.aboutCopy}>
                  <p>
                    Hi, I&apos;m <strong>{siteConfig.name}</strong>, a Senior Software Engineer passionate about building scalable, secure, and impactful systems.
                  </p>
                  <p>
                    My experience spans enterprise backend architecture, distributed systems, microservices, event-driven design, and cloud infrastructure across AWS and Azure.
                  </p>
                  <p>
                    I enjoy pairing deep backend work with clear product experiences—bringing together robust service design, practical full-stack delivery, and thoughtful engineering practices.
                  </p>
                </div>
                <div className={styles.aboutActions}>
                  <Link className={`${styles.button} ${styles.buttonPrimary}`} href="/#experience">
                    View experience
                    <ArrowRightIcon className={styles.buttonIcon} />
                  </Link>
                  <a className={`${styles.button} ${styles.buttonSecondary}`} href="#skills">
                    Explore skills
                  </a>
                </div>
              </div>

              <div className={styles.portraitColumn}>
                <div className={styles.portraitFrame}>
                  <Image
                    src="/Me_Vegas.webp"
                    alt="Portrait of Jishnu Vallabhaneni"
                    width={560}
                    height={840}
                    sizes="(max-width: 880px) min(100vw - 3rem, 30rem), 28rem"
                    className={styles.portrait}
                    priority
                  />
                </div>
                <p className={styles.portraitCaption}>
                  {siteConfig.shortRole} · Java, cloud platforms, distributed systems, and AI integrations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.credentialsSection}`} aria-labelledby="credentials-title">
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Credentials"
              title="Education and professional certifications."
              description="A foundation in computer engineering, cloud architecture, Java, Kubernetes, and applied AI platforms."
              id="credentials-title"
            />

            <div className={styles.credentialsGrid}>
              <article className={styles.credentialCard}>
                <h3>Education</h3>
                <ul className={styles.educationList}>
                  {education.map((item) => (
                    <li key={item.degree}>
                      <strong>{item.degree}</strong>
                      <span>{item.institution}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className={styles.credentialCard}>
                <h3>Certifications</h3>
                <ul className={styles.certificationList}>
                  {certifications.map((certification) => (
                    <li key={certification}>
                      <CheckIcon aria-hidden="true" />
                      <span>{certification}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="skills" className={styles.section} aria-labelledby="skills-title">
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Technical toolkit"
              title="Tools and practices for dependable delivery."
              description="Depth across backend engineering, distributed data, cloud automation, front-end delivery, and production-quality practices."
              id="skills-title"
            />

            <div className={styles.skillsGrid}>
              {skillGroups.map((group) => (
                <article className={styles.skillGroup} key={group.title}>
                  <h3>{group.title}</h3>
                  <ul className={styles.skillPills}>
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.aboutCtaSection}`} aria-labelledby="about-cta-title">
          <div className={styles.container}>
            <div className={styles.aboutCta}>
              <div>
                <p className={styles.eyebrow}>Next step</p>
                <h2 id="about-cta-title">Interested in the systems I build?</h2>
              </div>
              <Link className={`${styles.button} ${styles.buttonPrimary}`} href="/#contact">
                Start a conversation
                <ArrowRightIcon className={styles.buttonIcon} />
              </Link>
            </div>
          </div>
        </section>
    </main>
  );
}
