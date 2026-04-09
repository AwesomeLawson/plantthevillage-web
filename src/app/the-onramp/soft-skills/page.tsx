import Link from 'next/link';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import { softSkillPages } from '@/data/softSkills';
import styles from './soft-skills.module.css';

export default function SoftSkillsPage() {
  return (
    <div className={styles.page}>
      <Breadcrumb items={[{ label: 'The Onramp', href: '/the-onramp' }, { label: 'Soft skills' }]} />
      <h1 className={styles.title}>Soft skills</h1>
      <p className={styles.lead}>
        The interpersonal tools that determine whether a group stays together. Nonviolent communication, facilitation, conflict resolution, and meeting management are all learnable, and all underinvested in by people who would rather talk about water systems.
      </p>
      <div className={styles.list}>
        {softSkillPages.map((page) => (
          <Link key={page.slug} href={`/the-onramp/soft-skills/${page.slug}`} className={styles.card}>
            <span className={styles.cardTitle}>{page.title}</span>
            <p className={styles.excerpt}>{page.overview.slice(0, 120)}…</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
