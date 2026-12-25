import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchEventBySlug } from '../api/events';
import Spinner from '../components/Spinner/Spinner';
import Button from '../components/Button/Button';

function formatDateTime(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleString('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Tehran',
  });
}

const styles = {
  page: { padding: '24px 16px', maxWidth: '800px', margin: '0 auto' },
  backLink: {
    display: 'inline-block',
    marginBottom: '16px',
    textDecoration: 'none',
    color: '#1a73e8',
  },
  cover: {
    width: '100%',
    maxHeight: '320px',
    objectFit: 'cover',
    borderRadius: '12px',
    marginBottom: '16px',
  },
  meta: { margin: '8px 0', fontSize: '15px' },
  description: { marginTop: '16px', lineHeight: '1.8', fontSize: '16px' },
  buttonWrap: { marginTop: '20px' },
};

export default function EventDetailPage() {
  const { slug } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchEventBySlug(slug);
        if (isMounted) setEvent(data);
      } catch (err) {
        if (isMounted) setError(err.message || 'رویداد پیدا نشد');
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main style={styles.page}>
        <Spinner />
      </main>
    );
  }

  if (error || !event) {
    return (
      <main style={styles.page}>
        <p style={{ color: 'crimson' }}>{error || 'رویداد پیدا نشد'}</p>
        <Link to="/events" style={styles.backLink}>
          بازگشت به لیست رویدادها
        </Link>
      </main>
    );
  }

  return (
    <main style={styles.page}>
      <Link to="/events" style={styles.backLink}>
        ← بازگشت به رویدادها
      </Link>

      {event.cover_image ? (
        <img src={event.cover_image} alt={event.title} style={styles.cover} />
      ) : null}

      <h1>{event.title}</h1>

      <p style={styles.meta}>
        زمان شروع: {formatDateTime(event.starts_at)}
      </p>
      {event.ends_at ? (
        <p style={styles.meta}>
          زمان پایان: {formatDateTime(event.ends_at)}
        </p>
      ) : null}
      <p style={styles.meta}>مکان: {event.location}</p>

      <p style={styles.description}>{event.description}</p>

      {event.registration_url ? (
        <div style={styles.buttonWrap}>
          <Button
            label="ثبت‌نام"
            onClick={() =>
              window.open(
                event.registration_url,
                '_blank',
                'noopener,noreferrer'
              )
            }
          />
        </div>
      ) : null}
    </main>
  );
}