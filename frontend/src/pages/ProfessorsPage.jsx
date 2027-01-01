import { useEffect, useState } from 'react';
import { fetchProfessors } from '../api/professors';
import Spinner from '../components/Spinner/Spinner';
import EmptyState from '../components/EmptyState/EmptyState';

const styles = {
  page: { padding: '24px 16px', maxWidth: '1000px', margin: '0 auto' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '16px',
    marginTop: '16px',
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '12px',
    overflow: 'hidden',
    background: '#fff',
  },
  photo: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    display: 'block',
    background: '#eee',
  },
  photoPlaceholder: {
    width: '100%',
    height: '200px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#888',
    background: '#eee',
  },
  info: { padding: '12px' },
  name: { margin: 0, fontSize: '18px' },
  rank: { margin: '4px 0', color: '#0d6efd', fontSize: '14px' },
  bio: { margin: '8px 0', fontSize: '14px', lineHeight: '1.6' },
  interests: { display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' },
  interest: {
    background: '#eef',
    padding: '2px 8px',
    borderRadius: '999px',
    fontSize: '12px',
    color: '#333',
  },
};

export default function ProfessorsPage() {
  const [professors, setProfessors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      try {
        setLoading(true);
        const data = await fetchProfessors();
        if (isMounted) {
          setProfessors(Array.isArray(data) ? data : data.results || []);
        }
      } catch (err) {
        if (isMounted) setError(err.message || 'خطا در دریافت اساتید');
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <main style={styles.page}>
        <h1>اساتید</h1>
        <Spinner />
      </main>
    );
  }

  if (error) {
    return (
      <main style={styles.page}>
        <h1>اساتید</h1>
        <p style={{ color: 'crimson' }}>{error}</p>
      </main>
    );
  }

  if (professors.length === 0) {
    return (
      <main style={styles.page}>
        <h1>اساتید</h1>
        <EmptyState
          title="استادی وجود ندارد"
          description="در حال حاضر استادی برای نمایش ثبت نشده است."
        />
      </main>
    );
  }

  return (
    <main style={styles.page}>
      <h1>اساتید</h1>
      <div style={styles.grid}>
        {professors.map((p) => {
          const interests = (p.research_interests || '')
            .split(/[,،\n]/)
            .map((s) => s.trim())
            .filter(Boolean);

          return (
            <div key={p.id} style={styles.card}>
              {p.photo ? (
                <img src={p.photo} alt={p.name} style={styles.photo} />
              ) : (
                <div style={styles.photoPlaceholder} aria-label="بدون عکس">
                  {p.name?.[0] || '?'}
                </div>
              )}
              <div style={styles.info}>
                <h2 style={styles.name}>{p.name}</h2>
                <p style={styles.rank}>{p.academic_rank}</p>
                <p style={styles.bio}>{p.bio}</p>
                {interests.length > 0 && (
                  <div style={styles.interests}>
                    {interests.map((r, i) => (
                      <span key={i} style={styles.interest}>
                        {r}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}