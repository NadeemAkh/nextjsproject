import styles from '../styles/ProblemSolution.module.css'

export default function ProblemSolution() {
  return (
    <section className={styles.wrap}>
      <div className={styles.container}>
        <div className={styles.col}>
          <h2>The Problem</h2>
          <p>Most teams waste time on integration and setup. They need a simple solution that's ready to go.</p>
        </div>
        <div className={styles.col}>
          <h2>Our Solution</h2>
          <p>We provide plug-and-play templates, fast integrations, and 24/7 support so you can focus on growth.</p>
        </div>
      </div>
    </section>
  )
}
