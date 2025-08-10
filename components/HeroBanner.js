import styles from '../styles/HeroBanner.module.css'

export default function HeroBanner() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <h1>Grow your business with ease</h1>
        <p>Beautiful landing pages, easy setup, and powerful integrations to scale faster.</p>
        <div className={styles.ctaRow}>
          <button className={styles.primary}>Get Started</button>
          <button className={styles.ghost}>Book Demo</button>
        </div>
      </div>
      <aside className={styles.right}>
        <form className={styles.form}>
          <h3>Get early access</h3>
          <input type="text" placeholder="Full name" />
          <input type="email" placeholder="Email address" />
          <button type="submit">Join Waitlist</button>
        </form>
      </aside>
    </section>
  )
}
