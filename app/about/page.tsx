"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "../page.module.css";

export default function About() {
  return (
    <main className={styles.page}>
      {/* BACKGROUND */}
      <div className={styles.grid} />
      <div className={styles.glowLeft} />
      <div className={styles.glowRight} />

      {/* CONTENT */}
      <section className={styles.section}>
        <div className={`${styles.containerLg} ${styles.aboutLayout}`}>
          
          {/* LEFT COLUMN — TEXT */}
          <div className={styles.aboutContent}>
            <h1 className={styles.heading}>About Me</h1>

            <p className={styles.text}>
              Hi, I’m <strong>Jishnu Vallabhaneni</strong>, a Senior Software
              Engineer passionate about building scalable, secure, and impactful
              systems.
            </p>

            <p className={styles.text}>
              My experience spans enterprise backend architecture, distributed
              systems, microservices, event-driven design, and cloud
              infrastructure across AWS and Azure.
            </p>

            <p className={styles.text}>
              When I'm not coding, you might find me experimenting with new
              technologies, contributing to open source projects, or exploring
              the great outdoors.
            </p>

            {/* EDUCATION */}
            <h2 className={styles.label}>Education</h2>
            <div className={styles.education}>
              <p>Master of Science in Computer Engineering, Governors State University</p>
              <p>Bachelors in Computer Science, Jawaharlal Nehru Technological University</p>
            </div>

            {/* CERTIFICATIONS */}
            <h2 className={styles.label}>Certifications</h2>
            <ul className={styles.certifications}>
              <li>AWS Certified Solutions Architect – Professional</li>
              <li>Azure Solutions Architect Expert</li>
              <li>Certified Kubernetes Administrator (CKA)</li>
              <li>Oracle Certified Professional: Java SE 17 Developer</li>
              <li>Microsoft Azure AI Engineer Associate</li>
            </ul>

            {/* SKILLS */}
            <h2 className={styles.label}>Skills</h2>

            <div className={styles.skillsGrid}>
            {[
                ["Languages", ["Java (8+)", "JavaScript", "TypeScript", "Python"]],
                ["Backend Technologies", ["Spring Boot", "Spring MVC", "Spring Security", "Hibernate", "Microservices", "RESTful APIs"]],
                ["Frontend Technologies", ["React", "Redux", "Angular", "HTML5", "CSS3", "Bootstrap"]],
                ["Frameworks", ["Spring Batch", "Spring Cloud", "Spring AOP", "Spring Security"]],
                ["Cloud & AI Platforms", ["AWS (EC2, EKS, Lambda, S3)", "AWS AI Services", "Azure AI Services", "Google AI Platform"]],
                ["Databases", ["PostgreSQL", "Redshift", "Oracle", "MongoDB"]],
                ["CI/CD & DevOps", ["Jenkins", "GitHub Actions", "Docker", "Kubernetes", "Terraform"]],
                ["Testing Tools", ["JUnit", "Mockito", "Cypress", "Selenium", "Cucumber"]],
                ["Build & IDE", ["Maven", "Gradle", "IntelliJ", "Eclipse", "STS", "Docker"]],
            ].map(([title, items]) => (
                <div key={title as string} className={styles.skillGroup}>
                <h3 className={styles.skillTitle}>{title}</h3>
                <div className={styles.skillPills}>
                    {(items as string[]).map((item) => (
                    <span key={item}>{item}</span>
                    ))}
                </div>
                </div>
            ))}
            </div>
            {/* BACK LINK */}
            <div style={{ marginTop: "3rem" }}>
              <Link href="/" className={styles.link}>
                ← Back to Home
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN — IMAGE */}
          <div className={styles.aboutImageWrap}>
            <Image
              src="/Me_Vegas.png"
              alt="Jishnu Vallabhaneni"
              width={320}
              height={480}
              className={styles.aboutImage}
              priority
            />
          </div>

        </div>
      </section>
    </main>
  );
}
