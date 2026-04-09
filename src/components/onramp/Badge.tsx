import styles from './Badge.module.css';

type BadgeProps = {
  variant?: 'phase' | 'domain' | 'tag';
  children: React.ReactNode;
};

export default function Badge({ variant = 'tag', children }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>
      {children}
    </span>
  );
}
