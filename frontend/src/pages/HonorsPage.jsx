import { useEffect, useState } from "react";
import { getHonors } from "../api/honors";

import Pagination from "../components/Pagination/Pagination";
import Spinner from "../components/Spinner/Spinner";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";

import "./HonorsPage.css";

function HonorsPage() {
  const [honors, setHonors] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(3);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchHonors(page) {
    setLoading(true);
    setError("");

    try {
      const data = await getHonors(page);

      setHonors(data.results);
      setTotalCount(data.count);
      setPageSize(data.pageSize || 3);
    } catch (err) {
      setError("دریافت افتخارات با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHonors(currentPage);
  }, [currentPage]);

  const totalPages = Math.ceil(totalCount / pageSize);

  function handlePageChange(page) {
    setCurrentPage(page);
  }

  return (
    <main className="honors-page" dir="rtl">
      <h1>افتخارات انجمن علمی کامپیوتر</h1>

      {loading ? (
        <Spinner />
      ) : error ? (
        <ErrorMessage
          message={error}
          onRetry={() => fetchHonors(currentPage)}
        />
      ) : honors.length === 0 ? (
        <EmptyState
          title="افتخاری ثبت نشده است"
          description="در حال حاضر افتخاری برای نمایش وجود ندارد."
        />
      ) : (
        <>
          <div className="honors-list">
            {honors.map((honor) => (
              <article className="honor-card" key={honor.id}>
                {honor.image ? (
                  <img
                    src={honor.image}
                    alt={honor.title}
                    className="honor-image"
                  />
                ) : (
                  <div className="honor-image-placeholder">
                    تصویری ثبت نشده است
                  </div>
                )}

                <div className="honor-content">
                  <time dateTime={honor.date}>
                    {new Intl.DateTimeFormat("fa-IR", {
                      dateStyle: "long",
                    }).format(new Date(honor.date))}
                  </time>

                  <h2>{honor.title}</h2>

                  <p>{honor.description}</p>
                </div>
              </article>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </main>
  );
}

export default HonorsPage;