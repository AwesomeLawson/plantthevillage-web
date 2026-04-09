import Link from 'next/link';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import { resourcePages } from '@/data/resources';
import styles from './resources.module.css';

export default function ResourcesPage() {
  return (
    <div className={styles.page}>
      <Breadcrumb items={[{ label: 'The Onramp', href: '/the-onramp' }, { label: 'Resources' }]} />
      <h1 className={styles.title}>Resources</h1>
      <p className={styles.lead}>
        Books, videos, workshops, and communities to visit, curated for each track and phase. The books especially: most of what you need to know is already written down, well, and cheaply available.
      </p>
      <div className={styles.list}>
        {resourcePages.map((page) => (
          <Link key={page.slug} href={`/the-onramp/resources/${page.slug}`} className={styles.card}>
            <span className={styles.cardTitle}>{page.title}</span>
            <p className={styles.excerpt}>{page.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
