import styles from './VideoCard.module.css';

type VideoCardProps = {
  title: string;
  channel: string;
  duration: string;
  description: string;
  uncertain?: boolean;
};

function youtubeSearchUrl(title: string) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(title)}`;
}

export default function VideoCard({ title, channel, duration, description }: VideoCardProps) {
  const searchUrl = youtubeSearchUrl(title);

  return (
    <div className={styles.card}>
      <div className={styles.thumbnail} aria-hidden="true">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="18" r="18" fill="rgba(29,158,117,0.12)" />
          <polygon points="14,11 28,18 14,25" fill="var(--accent-skills)" />
        </svg>
      </div>
      <div className={styles.body}>
        <p className={styles.searchLabel}>Search YouTube for:</p>
        <a
          href={searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.title}
        >
          {title}
        </a>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
