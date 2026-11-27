import { DownloadIcon } from "./icons";
import styles from "../page.module.css";

type ResumeLinkProps = {
  href?: string;
};

export default function ResumeLink({ href }: ResumeLinkProps) {
  if (!href) {
    return (
      <span
        className={`${styles.button} ${styles.buttonSecondary} ${styles.buttonUnavailable}`}
        aria-disabled="true"
        title="A resume PDF has not been supplied yet."
      >
        <DownloadIcon className={styles.buttonIcon} />
        Résumé PDF unavailable
      </span>
    );
  }

  return (
    <a className={`${styles.button} ${styles.buttonSecondary}`} href={href} download>
      <DownloadIcon className={styles.buttonIcon} />
      Download résumé
    </a>
  );
}
