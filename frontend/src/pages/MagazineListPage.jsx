import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getIssues } from "../api/magazine";
import Spinner from "../components/Spinner/Spinner";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";
import Pagination from "../components/Pagination/Pagination";
import "./MagazineListPage.css";

function MagazineListPage() {
  const [issues, setIssues] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(false);

      try {
        const data = await getIssues(page);
        if (!cancelled) {
          setIssues(data.results);
          setTotalPages(Math.ceil(data.count / data.pageSize));
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [page, retry]);

  function renderContent() {
    if (loading) {
      return <Spinner message="در حال دریافت نشریه‌ها..." />;
    }

    if (error) {
      return (
        <ErrorMessage
          message="دریافت نشریه‌ها با خطا مواجه شد."
          onRetry={() => setRetry((value) => value + 1)}
        />
      );
    }

    if (issues.length === 0) {
      return (
        <EmptyState
          title="نشریه‌ای وجود ندارد"
          description="هنوز هیچ شماره‌ای منتشر نشده است."
          icon="📖"
        />
      );
    }

    return (
      <>
        <div className="magazine-grid">
          {issues.map((issue) => (
            <Link
              key={issue.slug}
              to={`/magazine/${issue.slug}`}
              className="magazine-card"
            >
              {issue.cover_image ? (
                <img
                  className="magazine-cover"
                  src={issue.cover_image}
                  alt={`جلد ${issue.title}`}
                />
              ) : (
                <div className="magazine-cover magazine-cover-placeholder">
                  <span>شماره</span>
                  <strong>{issue.issue_number.toLocaleString("fa-IR")}</strong>
                </div>
              )}

              <div className="magazine-info">
                <h2>{issue.title}</h2>
                <p>شماره‌ی {issue.issue_number.toLocaleString("fa-IR")}</p>
                <p>{new Date(issue.published_at).toLocaleDateString("fa-IR")}</p>
              </div>
            </Link>
          ))}
        </div>

        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </>
    );
  }

  return (
    <main className="magazine-page" dir="rtl">
      <h1>نشریه</h1>
      {renderContent()}
    </main>
  );
}

export default MagazineListPage;
