import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import RelatedChips from '@/components/onramp/RelatedChips';
import { softSkillPages, getSoftSkillPage } from '@/data/softSkills';
import styles from './slug.module.css';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return softSkillPages.map((p) => ({ slug: p.slug }));
}

export default async function SoftSkillSlugPage({ params }: Props) {
  const { slug } = await params;
  const page = getSoftSkillPage(slug);
  if (!page) notFound();

  return (
    <article className={styles.page}>
      <Breadcrumb items={[
        { label: 'The Onramp', href: '/the-onramp' },
        { label: 'Soft skills', href: '/the-onramp/soft-skills' },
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
