import { useEffect, useState } from "react";

import { getNews } from "../api/news";
import Card from "../components/Card/Card";
import Spinner from "../components/Spinner/Spinner";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";

function NewsListPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadNews() {
    setLoading(true);
    setError(false);
    

    try {
      const data = await getNews();
      setNews(data.results);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNews();
  }, []);

  return (
    <main dir="rtl">
      <h1>اخبار</h1>

      {loading ? (
        <Spinner message="در حال دریافت اخبار..." />
      ) : error ? (
        <ErrorMessage
          message="دریافت اخبار با خطا مواجه شد."
          onRetry={loadNews}
        />
      ) : news.length === 0 ? (
        <EmptyState
          title="خبری وجود ندارد"
          description="هنوز هیچ خبری منتشر نشده است."
          icon="📰"
        />
      ) : (
        <div className="news-list">
          {news.map((item) => (
            <Card key={item.slug} title={item.title}>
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
      )}
    </main>
  );
}

export default NewsListPage;