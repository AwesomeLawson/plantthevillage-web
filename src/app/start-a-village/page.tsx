import styles from './page.module.css';

export const metadata = {
  title: 'Start a Village — Plant the Village',
};

export default function StartAVillage() {
  return (
    <main className={styles.main}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Coming Soon</p>
        <h1 className={styles.title}>Start a Village</h1>
        <p className={styles.description}>
          A comprehensive blueprint for twenty to fifty families building a
          self-sufficient community — covering site selection, food systems,
          water infrastructure, energy, governance, and more.
        </p>
      </div>
    </main>
  );
}
