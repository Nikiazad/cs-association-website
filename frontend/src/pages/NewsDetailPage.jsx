
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getNewsBySlug } from "../api/news";
import Spinner from "../components/Spinner/Spinner";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";

function NewsDetailPage() {
  const { slug } = useParams();

  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [notFound, setNotFound] = useState(false);

  async function loadNews() {
    setLoading(true);
    setError(false);
    setNotFound(false);

    try {
      const data = await getNewsBySlug(slug);
      setNews(data);
    } catch (err) {
      setNews(null);

      if (
        err.message.includes("404") ||
        err.message.includes("پیدا نشد")
      ) {
        setNotFound(true);
      } else {
        setError(true);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNews();
  }, [slug]);

  return (
    <main dir="rtl" className="news-detail">
      {loading ? (
        <Spinner message="در حال دریافت خبر..." />
      ) : error ? (
        <ErrorMessage
          message="دریافت خبر با خطا مواجه شد."
          onRetry={loadNews}
        />
      ) : notFound ? (
        <EmptyState
          title="خبر پیدا نشد"
          description="خبر موردنظر وجود ندارد یا حذف شده است."
          icon="🔍"
        />
      ) : news ? (
        <article>
          <h1>{news.title}</h1>

          <small>
            تاریخ انتشار:{" "}
            {new Date(news.published_at).toLocaleDateString("fa-IR")}
          </small>

          {news.cover_image && (
            <img
              src={news.cover_image}
              alt={news.title}
              className="news-image"
            />
          )}

          <div className="news-detail-body">
            {news.body}
          </div>
        </article>
      ) : null}

      <Link to="/news">بازگشت به اخبار</Link>
    </main>
  );
}

export default NewsDetailPage;
