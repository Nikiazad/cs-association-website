import {
  CONTACT_EMAIL,
  CONTACT_SOCIALS,
  CONTACT_ADDRESS,
} from '../config';

const styles = {
  page: { padding: '24px 16px', maxWidth: '800px', margin: '0 auto' },
  section: { marginTop: '24px' },
  link: { color: '#0d6efd', textDecoration: 'none', wordBreak: 'break-all' },
  list: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' },
};

export default function ContactPage() {
  return (
    <main style={styles.page} dir="rtl">
      <h1>ارتباط با ما</h1>
      <p>برای هرگونه سوال یا همکاری از راه‌های زیر با ما در تماس باشید.</p>

      <section style={styles.section}>
        <h2>ایمیل</h2>
        <a href={`mailto:${CONTACT_EMAIL}`} style={styles.link}>
          {CONTACT_EMAIL}
        </a>
      </section>

      <section style={styles.section}>
        <h2>شبکه‌های اجتماعی</h2>
        <ul style={styles.list}>
          {CONTACT_SOCIALS.map((s, i) => (
            <li key={i}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.link}
              >
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section style={styles.section}>
        <h2>آدرس</h2>
        <p>{CONTACT_ADDRESS}</p>
      </section>
    </main>
  );
}