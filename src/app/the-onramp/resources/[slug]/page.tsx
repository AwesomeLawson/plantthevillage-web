import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import { resourcePages, getResourcePage } from '@/data/resources';
import styles from './slug.module.css';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return resourcePages.map((p) => ({ slug: p.slug }));
}

export default async function ResourceSlugPage({ params }: Props) {
  const { slug } = await params;
  const page = getResourcePage(slug);
  if (!page) notFound();

  return (
    <article className={styles.page}>
      <Breadcrumb items={[
        { label: 'The Onramp', href: '/the-onramp' },
        { label: 'Resources', href: '/the-onramp/resources' },
        { label: page.title },
      ]} />
      <h1 className={styles.title}>{page.title}</h1>
      <p className={styles.description}>{page.description}</p>

      {page.comingSoon && (
        <div className={styles.comingSoon}>
          <p>This section is in progress. In the meantime, each skill page lists the most relevant books and videos for that topic.</p>
          {slug === 'books' || slug === 'videos' ? (
            <p>
              Start with the <Link href="/the-onramp/skills/phase-1/water">water skills page</Link>, it has the most complete resource section.
            </p>
          ) : null}
        </div>
      )}
    </article>
  );
}
