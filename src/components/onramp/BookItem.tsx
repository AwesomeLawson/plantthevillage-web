import styles from './BookItem.module.css';

type BookItemProps = {
  title: string;
  author: string;
  annotation: string;
  spineColor?: string;
};

const spineColors = [
  'var(--accent-skills)',
  'var(--accent-community)',
  'var(--accent-soft)',
  '#64748b',
];

export default function BookItem({ title, author, annotation, spineColor }: BookItemProps) {
  const color = spineColor ?? spineColors[Math.abs(title.charCodeAt(0) + title.length) % spineColors.length];
  return (
    <div className={styles.item}>
      <div className={styles.spine} style={{ background: color }} />
      <div className={styles.body}>
        <p className={styles.title}>{title}</p>
        <p className={styles.author}>{author}</p>
        <p className={styles.annotation}>{annotation}</p>
      </div>
    </div>
  );
}
