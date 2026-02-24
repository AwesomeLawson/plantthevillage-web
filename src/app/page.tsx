import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title}>Plant the Village</h1>
        <p className={styles.subtitle}>
          A manifesto for rooted living. Growing food, building community, and
          restoring our connection to the land.
        </p>
      </section>

      <hr className={styles.divider} />

      <section className={styles.manifesto}>
        <p>
          We have wandered far from the soil. Generations ago, every community
          knew how to feed itself. Gardens lined the yards, orchards anchored the
          neighborhoods, and the act of growing was as ordinary as breathing.
          Somewhere along the way, we traded that for convenience&mdash;and lost
          something essential in the exchange.
        </p>
        <p>
          Plant the Village is a call to return. Not backward, but downward:
          into the dirt, into the roots, into the quiet work that sustains
          everything above. It begins with a single act&mdash;putting a seed in
          the ground&mdash;and grows into something larger: a network of people
          who believe that a planted village is a resilient village.
        </p>
        <p>
          We plant not just for harvest, but for connection. A shared garden is a
          commons. A fruit tree on a street corner is an invitation. When we grow
          food together, we remember how to be neighbors. We slow down. We show
          up. We tend to something beyond ourselves.
        </p>
        <p>
          This is not a program or a product. It is a practice. Start where you
          are. Plant what grows. Share what you can. The village is not a place
          you find&mdash;it is a place you grow.
        </p>
      </section>

      <nav className={styles.nav}>
        <Link href="/principles" className={styles.navLink}>
          Principles
        </Link>
        <Link href="/get-started" className={styles.navLink}>
          Get Started
        </Link>
      </nav>
    </div>
  );
}
