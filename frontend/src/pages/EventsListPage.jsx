import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchEvents } from '../api/events';
import Card from '../components/Card/Card';
import Spinner from '../components/Spinner/Spinner';
import EmptyState from '../components/EmptyState/EmptyState';
import Badge from '../components/Badge/Badge';
import Pagination from '../components/Pagination/Pagination';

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
  page: { padding: '24px 16px', maxWidth: '900px', margin: '0 auto' },
  filters: {
    display: 'flex',
    gap: '8px',
    marginTop: '12px',
    flexWrap: 'wrap',
  },
  filterBtn: {
    padding: '8px 16px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    cursor: 'pointer',
    background: '#fff',
    color: '#333',
    fontSize: '14px',
    fontFamily: 'inherit',
  },
  filterBtnActive: {
    background: '#0d6efd',
    color: '#fff',
    borderColor: '#0d6efd',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '16px',
    marginTop: '16px',
  },
  link: { textDecoration: 'none', color: 'inherit', display: 'block' },
  cover: {
    width: '100%',
    height: '160px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '8px',
  },
  meta: { margin: '6px 0', fontSize: '14px' },
};

const FILTERS = [
  { key: 'all', label: 'همه' },
  { key: 'upcoming', label: 'آینده' },
  { key: 'past', label: 'گذشته' },
];

export default function EventsListPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const currentUpcoming =
    activeFilter === 'upcoming' ? true :
    activeFilter === 'past' ? false :
    undefined;

  useEffect(() => {
    let isMounted = true;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchEvents({ upcoming: currentUpcoming, page });
        if (isMounted) {
          setEvents(data.results || []);
          setTotalPages(data.total_pages || 1);
        }
      } catch (err) {
        if (isMounted) setError(err.message || 'خطا در دریافت رویدادها');
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, [activeFilter, page]);

  const handleFilterChange = (key) => {
    setActiveFilter(key);
    setPage(1);
  };

  const filtersBar = (
    <div style={styles.filters}>
      {FILTERS.map((f) => (
        <button
          key={f.key}
          onClick={() => handleFilterChange(f.key)}
          style={{
            ...styles.filterBtn,
            ...(activeFilter === f.key ? styles.filterBtnActive : {}),
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );

  if (loading) {
    return (
      <main style={styles.page}>
        <h1>رویدادها</h1>
        {filtersBar}
        <Spinner />
      </main>
    );
  }

  if (error) {
    return (
      <main style={styles.page}>
        <h1>رویدادها</h1>
        {filtersBar}
        <p style={{ color: 'crimson' }}>{error}</p>
      </main>
    );
  }

  if (events.length === 0) {
    return (
      <main style={styles.page}>
        <h1>رویدادها</h1>
        {filtersBar}
        <EmptyState
          title="رویدادی وجود ندارد"
          description="در حال حاضر رویدادی برای نمایش ثبت نشده است."
        />
      </main>
    );
  }
return (
  <main style={styles.page}>
    <h1>رویدادها</h1>
    {filtersBar}
    <div style={styles.grid}>
      {events.map((event) => (
        <Card key={event.slug} title={event.title}>
          <Link to={'/events/' + event.slug} style={styles.link}>
            {event.cover_image ? (
              <img
                src={event.cover_image}
                alt={event.title}
                style={styles.cover}
              />
            ) : null}
            <p style={styles.meta}>
              شروع: {formatDateTime(event.starts_at)}
            </p>
            {event.ends_at ? (
              <p style={styles.meta}>
                پایان: {formatDateTime(event.ends_at)}
              </p>
            ) : null}
            <p style={styles.meta}>مکان: {event.location}</p>
            <Badge
              text={event.is_upcoming ? 'آینده' : 'گذشته'}
              color={event.is_upcoming ? 'green' : 'red'}
            />
          </Link>
        </Card>
      ))}
    </div>
    {totalPages > 1 && (
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    )}
  </main>
);
}
