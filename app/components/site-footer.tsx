import { GitHubIcon, LinkedInIcon } from "./icons";
import { siteConfig } from "../../lib/portfolio";
import styles from "./site-footer.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        <div className={styles.links} aria-label="Social links">
          <a href={siteConfig.linkedinUrl} target="_blank" rel="noreferrer">
            <LinkedInIcon />
            <span className="srOnly">LinkedIn (opens in a new tab)</span>
          </a>
          <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer">
            <GitHubIcon />
            <span className="srOnly">GitHub (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
