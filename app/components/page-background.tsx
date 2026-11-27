import styles from "../page.module.css";

export default function PageBackground() {
  return (
    <div className={styles.pageBackground} aria-hidden="true">
      <div className={styles.backgroundGrid} />
      <div className={styles.backgroundGlowOne} />
      <div className={styles.backgroundGlowTwo} />
    </div>
  );
}
