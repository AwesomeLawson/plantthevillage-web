import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import RelatedChips from '@/components/onramp/RelatedChips';
import { cottageEconomyPages, getCottageEconomyPage } from '@/data/cottageEconomy';
import styles from './slug.module.css';

type Props = { params: Promise<{ phase: string; topic: string }> };

const phaseLabels: Record<string, string> = {
  'phase-1': 'Phase 1: Individual income',
  'phase-2': 'Phase 2: Group income',
  'phase-3': 'Phase 3: Community identity',
};

export async function generateStaticParams() {
  return cottageEconomyPages.map((p) => ({ phase: p.phase, topic: p.topic }));
}

export default async function CottageEconomyTopicPage({ params }: Props) {
  const { phase, topic } = await params;
  const page = getCottageEconomyPage(phase, topic);
  if (!page) notFound();

  const phaseLabel = phaseLabels[phase] ?? phase;

  return (
    <article className={styles.page}>
      <Breadcrumb items={[
        { label: 'The Onramp', href: '/the-onramp' },
        { label: 'Cottage economy', href: '/the-onramp/cottage-economy' },
        { label: phaseLabel, href: `/the-onramp/cottage-economy/${phase}` },
        { label: page.title },
      ]} />
      <h1 className={styles.title}>{page.title}</h1>
      <p className={styles.overview}>{page.overview}</p>

      {page.sections.map((section) => (
        <section key={section.heading} className={styles.section}>
          <h2 className={styles.sectionHeading}>{section.heading}</h2>
          <p className={styles.sectionBody}>{section.body}</p>
        </section>
      ))}

      <RelatedChips items={page.related} />
    </article>
  );
}
