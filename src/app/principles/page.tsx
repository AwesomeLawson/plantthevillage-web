import Link from "next/link";
import styles from "./page.module.css";

export default function Principles() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.back}>
          Plant the Village
        </Link>
      </header>

      <article className={styles.content}>
        <h1 className={styles.title}>Principles</h1>
        <p className={styles.intro}>
          The ideas that guide our work. These are not rules&mdash;they are roots.
        </p>

        <p>Content coming soon.</p>
      </article>
    </div>
  );
}
