import Link from 'next/link';
import styles from './page.module.css';

const tracks = [
  {
    label: 'Skills',
    href: '/the-onramp/skills',
    accent: 'var(--accent-skills)',
    description: 'Food, water, energy, waste, and construction, organized into three phases, from apartment-scale projects to community infrastructure.',
  },
  {
    label: 'Community',
    href: '/the-onramp/community',
    accent: 'var(--accent-community)',
    description: 'How to find the right people, build trust, align on values, and form a legally sound group before searching for land.',
  },
  {
    label: 'Soft skills',
    href: '/the-onramp/soft-skills',
    accent: 'var(--accent-soft)',
    description: 'Nonviolent communication, consensus facilitation, conflict resolution, and the other interpersonal tools that determine whether a group holds together.',
  },
  {
    label: 'Resources',
    href: '/the-onramp/resources',
    accent: 'var(--accent-resources)',
    description: 'Books, videos, workshops, and communities to visit, organized by track and phase.',
  },
  {
    label: 'Cottage economy',
    href: '/the-onramp/cottage-economy',
    accent: 'var(--accent-cottage)',
    description: 'Turn skill proficiency into income, from individual craft sales to collective production to a community economic identity others recognize and value.',
  },
  {
    label: 'Health',
    href: '/the-onramp/health',
    accent: 'var(--accent-health)',
    description: 'Household preparedness, first aid, herbalism as complement to care, and the community formation work of recruiting a licensed practitioner to your founding group.',
  },
];

const startToday = [
  'Do a two-week waste audit. Track every item you throw away.',
  'Calculate your roof\'s rainwater potential using the catchment calculator on the water page.',
  'Read Gaia\'s Garden by Toby Hemenway. It covers more than it looks like it will.',
  'Attend one hands-on workshop, a permaculture intro day, a natural building workshop, anything that gets you working with your hands alongside people with related interests.',
  'Have one honest conversation with someone in your life about what you\'re thinking. Notice who responds with curiosity.',
  'A skill that feeds your family can also generate income. Learn to price, sell, and eventually build an economy around what you make.',
  'Preparedness starts at home. Get your first aid certification current, stock a proper kit, and know when to call for help.',
];

export default function HomePage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>The Onramp</h1>
        <p className={styles.subtitle}>
          A skills curriculum and community formation guide. Start where you are. Build what you can. Find your people.
        </p>
      </div>

      <div className={styles.intro}>
        <p>
          Most guides to self-sufficiency are either vague lifestyle content or overwhelming survivalist manuals. This is neither. It's a structured curriculum that starts with skills any renter can build today, a rain barrel, a worm bin, a container garden, and scales toward the knowledge needed to design and live in an intentional community. The three phases are not stages you must complete in order; they're a map. Start wherever makes sense for your situation and move when you're ready.
        </p>
      </div>

      <div className={styles.tracks}>
        {tracks.map((track) => (
          <Link
            key={track.href}
            href={track.href}
            className={styles.trackCard}
            style={{ '--track-accent': track.accent } as React.CSSProperties}
          >
            <span className={styles.trackLabel}>{track.label}</span>
            <p className={styles.trackDesc}>{track.description}</p>
          </Link>
        ))}
      </div>

      <div className={styles.startSection}>
        <h2 className={styles.startHeading}>Start today</h2>
        <ul className={styles.startList}>
          {startToday.map((item, i) => (
            <li key={i} className={styles.startItem}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
