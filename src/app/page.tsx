import Essay from '@/content/essay.mdx';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>The New Feudalism</h1>
        <p className={styles.subtitle}>
          How AI Is Reshaping Power, Labor, and the Case
          <br />
          for Building Something Different
        </p>
        <p className={styles.byline}>
          Matt Lawson &mdash; February 2026
        </p>
        <hr className={styles.rule} />
      </header>
      <article className={styles.prose}>
        <Essay />
      </article>
    </main>
  );
}
