
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getNews } from "../api/news";
import Card from "../components/Card/Card";
import Spinner from "../components/Spinner/Spinner";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";
import Pagination from "../components/Pagination/Pagination";

function NewsListPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  async function loadNews(page = currentPage) {
    setLoading(true);
    setError(false);
    setCurrentPage(page);

    try {
      const data = await getNews(page);
      setNews(data.results);
      setTotalPages(Math.ceil(data.count / data.pageSize));
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNews(1);
  }, []);

  return (
    <main dir="rtl">
      <h1>اخبار</h1>

      {loading ? (
        <Spinner message="در حال دریافت اخبار..." />
      ) : error ? (
        <ErrorMessage
          message="دریافت اخبار با خطا مواجه شد."
          onRetry={() => loadNews(currentPage)}
        />
      ) : news.length === 0 ? (
        <EmptyState
          title="خبری وجود ندارد"
          description="هنوز هیچ خبری منتشر نشده است."
          icon="📰"
        />
      ) : (
        <>
          <div className="news-list">
            {news.map((item) => (
              <Card
                key={item.slug}
                title={
                  <Link to={`/news/${item.slug}`}>
                    {item.title}
                  </Link>
                }
              >
                {item.cover_image && (
                  <img
                    src={item.cover_image}
                    alt={item.title}
                    className="news-image"
                  />
                )}

                <p>{item.summary}</p>

                <small>
                  تاریخ انتشار:{" "}
                  {new Date(item.published_at).toLocaleDateString("fa-IR")}
                </small>
              </Card>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={loadNews}
          />
        </>
      )}
    </main>
  );
}

export default NewsListPage;
