import styles from "./page.module.css";

const foundation = [
  ["Web application", "Next.js App Router · independently deployable"],
  ["Business API", "NestJS REST · versioned at /api/v1"],
  ["Data platform", "Prisma + MySQL · domain schema not implemented yet"],
] as const;

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.eyebrow}><span className={styles.dot} /> PROJECT FOUNDATION</div>
      <section className={styles.hero}>
        <p className={styles.kicker}>RETAIL OPERATIONS PLATFORM</p>
        <h1>One clearer view<br />of your business.</h1>
        <p className={styles.intro}>
          The development foundation is ready for the next phase. Business workflows are not yet implemented.
        </p>
      </section>
      <section className={styles.grid} aria-label="Technology foundation">
        {foundation.map(([title, description], index) => (
          <article className={styles.card} key={title}>
            <span className={styles.number}>0{index + 1}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </section>
      <footer className={styles.footer}>
        <span>Foundation phase</span>
        <span>Original BRD required before domain analysis</span>
      </footer>
    </main>
  );
}
