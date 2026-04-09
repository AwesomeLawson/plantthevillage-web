import Link from 'next/link';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import { communityPages } from '@/data/community';
import styles from './community.module.css';

export default function CommunityPage() {
  return (
    <div className={styles.page}>
      <Breadcrumb items={[{ label: 'The Onramp', href: '/the-onramp' }, { label: 'Community' }]} />
      <h1 className={styles.title}>Community formation</h1>
      <p className={styles.lead}>
        The technical skills in this curriculum are learnable alone. Community formation isn't. This track covers how to find people worth building with, how to build trust before making commitments, and how to structure a group legally and socially for the long run.
      </p>
      <div className={styles.list}>
        {communityPages.map((page) => (
          <Link key={page.slug} href={`/the-onramp/community/${page.slug}`} className={styles.card}>
            <span className={styles.cardTitle}>{page.title}</span>
            <p className={styles.excerpt}>{page.overview.slice(0, 120)}…</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
