import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import { phases, getSkillsByPhase } from '@/data/skills';
import styles from './phase.module.css';

type Props = { params: Promise<{ phase: string }> };

export async function generateStaticParams() {
  return phases.map((p) => ({ phase: p.slug }));
}

export default async function PhasePage({ params }: Props) {
  const { phase } = await params;
  const phaseData = phases.find((p) => p.slug === phase);
  if (!phaseData) notFound();
  const skills = getSkillsByPhase(phase);

  return (
    <div className={styles.page}>
      <Breadcrumb items={[
        { label: 'The Onramp', href: '/the-onramp' },
        { label: 'Skills', href: '/the-onramp/skills' },
        { label: phaseData.label },
      ]} />
      <h1 className={styles.title}>{phaseData.label}</h1>
      <div className={styles.grid}>
        {skills.map((skill) => (
          <Link
            key={skill.domain}
            href={`/the-onramp/skills/${phase}/${skill.domain}`}
            className={styles.card}
          >
            <span className={styles.domain}>{skill.domain.charAt(0).toUpperCase() + skill.domain.slice(1)}</span>
            <p className={styles.cardTitle}>{skill.title}</p>
            <p className={styles.excerpt}>{skill.overview.slice(0, 100)}…</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
