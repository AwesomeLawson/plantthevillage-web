import Link from 'next/link';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import { cottageEconomyPages } from '@/data/cottageEconomy';
import styles from './cottage-economy.module.css';

const phases = [
  {
    slug: 'phase-1',
    label: 'Phase 1: Individual income',
    description: 'Validate what you make, price it honestly, understand the legal basics, find your sales channels, and reinvest early income in the craft.',
  },
  {
    slug: 'phase-2',
    label: 'Phase 2: Group income',
    description: 'Move from individual production to collective work, shared labor, shared equipment, cooperative structures, a shared brand, and recurring customer relationships.',
  },
  {
    slug: 'phase-3',
    label: 'Phase 3: Community identity',
    description: 'Develop a signature product or craft, build a community brand grounded in values, offer apprenticeship as both income and transmission, and reinvest external income in community infrastructure.',
  },
];

export default function CottageEconomyPage() {
  return (
    <div className={styles.page}>
      <Breadcrumb items={[{ label: 'The Onramp', href: '/the-onramp' }, { label: 'Cottage economy' }]} />
      <h1 className={styles.title}>Cottage economy</h1>
      <p className={styles.lead}>
        Skill proficiency that sustains a household can also sustain a community. This track moves from individual craft sales through collective production to the point where a community is known for what it makes, where its values are visible in its work, and that work generates income that funds the rest of community life.
      </p>
      <div className={styles.phases}>
        {phases.map((phase) => {
          const phasePages = cottageEconomyPages.filter((p) => p.phase === phase.slug);
          return (
            <div key={phase.slug} className={styles.phaseBlock}>
              <Link href={`/the-onramp/cottage-economy/${phase.slug}`} className={styles.phaseHeading}>
                {phase.label}
              </Link>
              <p className={styles.phaseDesc}>{phase.description}</p>
              <div className={styles.topicList}>
                {phasePages.map((p) => (
                  <Link
                    key={p.topic}
                    href={`/the-onramp/cottage-economy/${phase.slug}/${p.topic}`}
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
