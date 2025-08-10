
import styles from '../styles/Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1>Welcome to Our Landing Page</h1>
        <p>We help you solve problems with our amazing solutions.</p>
        <button className={styles.button}>Get Started</button>
      </div>
      <img src="/hero.jpg" alt="Hero" className={styles.image} />
    </section>
  );
}
