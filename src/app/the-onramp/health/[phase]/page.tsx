import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import { healthPages } from '@/data/health';
import styles from './phase.module.css';

type Props = { params: Promise<{ phase: string }> };

const phaseLabels: Record<string, string> = {
  'phase-1': 'Phase 1: Household preparedness',
  'phase-2': 'Phase 2: Deeper preparation',
};

export async function generateStaticParams() {
  return ['phase-1', 'phase-2'].map((phase) => ({ phase }));
}

export default async function HealthPhasePage({ params }: Props) {
  const { phase } = await params;
  const label = phaseLabels[phase];
  if (!label) notFound();

  const pages = healthPages.filter((p) => p.phase === phase);

  return (
    <div className={styles.page}>
      <Breadcrumb items={[
        { label: 'The Onramp', href: '/the-onramp' },
        { label: 'Health', href: '/the-onramp/health' },
        { label: label },
      ]} />
      <h1 className={styles.title}>{label}</h1>
      <div className={styles.list}>
        {pages.map((p) => (
          <Link
            key={p.topic}
            href={`/the-onramp/health/${phase}/${p.topic}`}
            className={styles.card}
          >
            <span className={styles.cardTitle}>{p.title}</span>
            <p className={styles.excerpt}>{p.overview.slice(0, 120)}…</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
