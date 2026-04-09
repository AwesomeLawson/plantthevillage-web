import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import { cottageEconomyPages } from '@/data/cottageEconomy';
import styles from './phase.module.css';

type Props = { params: Promise<{ phase: string }> };

const phaseLabels: Record<string, string> = {
  'phase-1': 'Phase 1: Individual income',
  'phase-2': 'Phase 2: Group income',
  'phase-3': 'Phase 3: Community identity',
};

export async function generateStaticParams() {
  return ['phase-1', 'phase-2', 'phase-3'].map((phase) => ({ phase }));
}

export default async function CottageEconomyPhasePage({ params }: Props) {
  const { phase } = await params;
  const label = phaseLabels[phase];
  if (!label) notFound();

  const pages = cottageEconomyPages.filter((p) => p.phase === phase);

  return (
    <div className={styles.page}>
      <Breadcrumb items={[
        { label: 'The Onramp', href: '/the-onramp' },
        { label: 'Cottage economy', href: '/the-onramp/cottage-economy' },
        { label: label },
      ]} />
      <h1 className={styles.title}>{label}</h1>
      <div className={styles.list}>
        {pages.map((p) => (
          <Link
            key={p.topic}
            href={`/the-onramp/cottage-economy/${phase}/${p.topic}`}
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
