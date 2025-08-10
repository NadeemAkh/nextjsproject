import styles from '../styles/ContactForm.module.css'

export default function ContactForm() {
  return (
    <section id="contact" className={styles.wrap}>
      <div className={styles.inner}>
        <h3>Contact Us</h3>
        <form className={styles.form}>
          <input placeholder="Your name" />
          <input placeholder="Email address" />
          <textarea placeholder="Message"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  )
}
