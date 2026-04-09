import Link from 'next/link';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import { healthPages } from '@/data/health';
import styles from './health.module.css';

const phases = [
  {
    slug: 'phase-1',
    label: 'Phase 1: Household preparedness',
    description: 'First aid certification, home herbalism, nutrition as health infrastructure, mental health first aid, a stocked home pharmacy, and knowing when to refer out.',
  },
  {
    slug: 'phase-2',
    label: 'Phase 2: Deeper preparation',
    description: 'Wilderness medicine training, an expanded medicinal plant repertoire, designing community life to support health, and maintaining health records that work when you need them.',
  },
];

export default function HealthPage() {
  return (
    <div className={styles.page}>
      <Breadcrumb items={[{ label: 'The Onramp', href: '/the-onramp' }, { label: 'Health' }]} />
      <h1 className={styles.title}>Health</h1>
      <p className={styles.lead}>
        Household and community health preparedness, from baseline first aid and home herbalism through wilderness medicine and community-scale health systems. Every page includes a clear scope statement. These skills support health; they do not substitute for licensed care.
      </p>
      <div className={styles.phases}>
        {phases.map((phase) => {
          const phasePages = healthPages.filter((p) => p.phase === phase.slug);
          return (
            <div key={phase.slug} className={styles.phaseBlock}>
              <Link href={`/the-onramp/health/${phase.slug}`} className={styles.phaseHeading}>
                {phase.label}
              </Link>
              <p className={styles.phaseDesc}>{phase.description}</p>
              <div className={styles.topicList}>
                {phasePages.map((p) => (
                  <Link
                    key={p.topic}
                    href={`/the-onramp/health/${phase.slug}/${p.topic}`}
                    className={styles.topicLink}
                  >
                    {p.title}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
