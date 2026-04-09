import Link from 'next/link';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import { phases } from '@/data/skills';
import styles from './skills.module.css';

export default function SkillsPage() {
  return (
    <div className={styles.page}>
      <Breadcrumb items={[{ label: 'The Onramp', href: '/the-onramp' }, { label: 'Skills' }]} />
      <h1 className={styles.title}>Skills curriculum</h1>
      <p className={styles.lead}>
        Three phases, five domains. Start in phase 1 with projects you can do in an apartment or on a rented lot. Move to phase 2 when you have access to land and want to build real systems. Phase 3 is community-scale design and infrastructure.
      </p>
      <div className={styles.phases}>
        {phases.map((phase) => (
          <div key={phase.slug} className={styles.phaseBlock}>
            <Link href={`/the-onramp/skills/${phase.slug}`} className={styles.phaseHeading}>
              {phase.label}
            </Link>
            <div className={styles.domainList}>
              {phase.domains.map((domain) => (
                <Link
                  key={domain}
                  href={`/the-onramp/skills/${phase.slug}/${domain}`}
                  className={styles.domainLink}
                >
                  {domain.charAt(0).toUpperCase() + domain.slice(1)}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
