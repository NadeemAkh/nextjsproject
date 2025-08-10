import styles from '../styles/TrustIndicators.module.css'

export default function TrustIndicators() {
  return (
    <section className={styles.wrap}>
      <div className={styles.row}>
        {Array.from({length:5}).map((_,i) => (
          <div key={i} className={styles.logo}></div>
        ))}
      </div>
    </section>
  )
}
