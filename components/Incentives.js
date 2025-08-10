import styles from '../styles/Incentives.module.css'

export default function Incentives() {
  return (
    <section className={styles.wrap}>
      <div className={styles.container}>
        <div className={styles.box}>
          <h3>Feature One</h3>
          <p>Short benefit explanation.</p>
        </div>
        <div className={styles.box}>
          <h3>How It Works</h3>
          <ol>
            <li>Sign up</li>
            <li>Customize</li>
            <li>Launch</li>
          </ol>
        </div>
        <div className={styles.box}>
          <h3>Feature Two</h3>
          <p>Another short benefit blurb.</p>
        </div>
      </div>
    </section>
  )
}
