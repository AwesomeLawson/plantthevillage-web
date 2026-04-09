import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/onramp/Breadcrumb';
import Badge from '@/components/onramp/Badge';
import VideoCard from '@/components/onramp/VideoCard';
import BookItem from '@/components/onramp/BookItem';
import ProjectBox from '@/components/onramp/ProjectBox';
import RelatedChips from '@/components/onramp/RelatedChips';
import CatchmentCalculator from '@/components/onramp/CatchmentCalculator';
import { skillPages, phases, getSkillPage } from '@/data/skills';
import styles from './domain.module.css';

type Props = { params: Promise<{ phase: string; domain: string }> };

export async function generateStaticParams() {
  return skillPages.map((s) => ({ phase: s.phase, domain: s.domain }));
}

function phaseLabel(phaseSlug: string) {
  const found = phases.find((p) => p.slug === phaseSlug);
  return found?.label ?? phaseSlug;
}

export default async function DomainPage({ params }: Props) {
  const { phase, domain } = await params;
  const skill = getSkillPage(phase, domain);
  if (!skill) notFound();

  const pLabel = phaseLabel(phase);

  return (
    <article className={styles.page}>
      <Breadcrumb items={[
        { label: 'The Onramp', href: '/the-onramp' },
        { label: 'Skills', href: '/the-onramp/skills' },
        { label: pLabel, href: `/the-onramp/skills/${phase}` },
        { label: domain.charAt(0).toUpperCase() + domain.slice(1) },
      ]} />

      <div className={styles.pills}>
        <Badge variant="phase">{pLabel.replace('Phase ', 'Phase ')}</Badge>
        {' '}
        <Badge variant="domain">{domain.charAt(0).toUpperCase() + domain.slice(1)}</Badge>
        {' '}
        {skill.tags.map((tag) => (
          <Badge key={tag} variant="tag">{tag}</Badge>
        ))}
      </div>

      <h1 className={styles.title}>{skill.title}</h1>

      <section className={styles.section}>
        <p className={styles.overview}>{skill.overview}</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Start here</h2>
        <div className={styles.videos}>
          {skill.videos.map((v, i) => (
            <VideoCard
              key={i}
              title={v.title}
              channel={v.channel}
              duration={v.duration}
              description={v.description}
              uncertain={v.uncertain}
            />
          ))}
        </div>
        {skill.videos.some((v) => v.uncertain) && (
          <p className={styles.verifyNote}>* Video titles marked with an asterisk are approximate, verify before sharing.</p>
        )}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>First project</h2>
        <ProjectBox
          title={skill.project.title}
          body={skill.project.body}
          cost={skill.project.cost}
          time={skill.project.time}
        >
          {skill.project.hasCalculator && <CatchmentCalculator />}
        </ProjectBox>
      </section>

      {skill.nextPhase && (
        <div className={styles.nextPhase}>
          <span className={styles.nextLabel}>Next</span>
          <p>
            {skill.nextPhase.text}{' '}
            <Link href={skill.nextPhase.href}>See {skill.nextPhase.href.split('/').slice(-1)[0]} in {skill.nextPhase.href.split('/').slice(-2,-1)[0].replace('-', ' ')} →</Link>
          </p>
        </div>
      )}

      {skill.books.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionHeading}>Go deeper</h2>
          <div className={styles.books}>
            {skill.books.map((book, i) => (
              <BookItem
                key={i}
                title={book.title}
                author={book.author}
                annotation={book.annotation}
              />
            ))}
          </div>
        </section>
      )}

      <RelatedChips items={skill.related} />
    </article>
  );
}
