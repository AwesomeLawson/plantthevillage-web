import Link from "next/link";
import styles from "./page.module.css";

export default function GetStarted() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.back}>
          Plant the Village
        </Link>
      </header>

      <article className={styles.content}>
        <h1 className={styles.title}>Get Started</h1>
        <p className={styles.intro}>
          You do not need permission to begin. Here is how to plant the village
          where you are.
        </p>

        <p>Content coming soon.</p>
      </article>
    </div>
  );
}
