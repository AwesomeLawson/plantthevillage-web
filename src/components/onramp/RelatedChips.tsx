import Link from 'next/link';
import styles from './RelatedChips.module.css';

type RelatedChipsProps = {
  items: { label: string; href: string }[];
};

export default function RelatedChips({ items }: RelatedChipsProps) {
  return (
    <div className={styles.container}>
      <p className={styles.label}>Related</p>
      <div className={styles.chips}>
        {items.map((item) => (
          <Link key={item.href} href={item.href} className={styles.chip}>
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
