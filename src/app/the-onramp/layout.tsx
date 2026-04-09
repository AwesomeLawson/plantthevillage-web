import Sidebar from '@/components/onramp/Sidebar';
import styles from './onramp.module.css';

export default function OnrampLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.onrampRoot}>
      <div className={styles.wrapper}>
        <Sidebar />
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
