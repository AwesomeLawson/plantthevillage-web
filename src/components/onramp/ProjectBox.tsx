import styles from './ProjectBox.module.css';

type ProjectBoxProps = {
  title: string;
  body: string;
  cost: string;
  time: string;
  children?: React.ReactNode;
};

export default function ProjectBox({ title, body, cost, time, children }: ProjectBoxProps) {
  return (
    <div className={styles.box}>
      <h3 className={styles.title}>{title}</h3>
      {body.split('\n\n').map((para, i) => (
        <p key={i} className={styles.body}>{para}</p>
      ))}
      {children && <div className={styles.children}>{children}</div>}
      <div className={styles.meta}>
        <span><strong>Cost:</strong> {cost}</span>
        <span><strong>Time:</strong> {time}</span>
      </div>
    </div>
  );
}
