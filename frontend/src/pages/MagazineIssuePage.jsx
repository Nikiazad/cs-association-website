import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getIssueBySlug } from "../api/magazine";
import Spinner from "../components/Spinner/Spinner";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";
import "./MagazineIssuePage.css";

function MagazineIssuePage() {
  const { slug } = useParams();
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const data = await getIssueBySlug(slug);
        if (!cancelled) setIssue(data);
      } catch (err) {
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [slug, retry]);

  function renderContent() {
    if (loading) {
      return <Spinner message="در حال دریافت شماره..." />;
    }

    if (error?.message.includes("404")) {
      return (
        <EmptyState
          title="شماره پیدا نشد"
          description="شماره‌ای با این نشانی وجود ندارد."
          icon="📖"
        />
      );
    }

    if (error) {
      return (
        <ErrorMessage
          message="دریافت شماره با خطا مواجه شد."
          onRetry={() => setRetry((value) => value + 1)}
        />
      );
    }

    return (
      <>
        <header className="issue-header">
          <h1>{issue.title}</h1>
          <p>شماره‌ی {issue.issue_number.toLocaleString("fa-IR")}</p>
        </header>

        <iframe
          className="issue-frame"
          src={issue.entry_url}
          title={issue.title}
        />

        <section className="issue-comments">
          <h2>نظرها (به‌زودی)</h2>
        </section>
      </>
    );
  }

  return (
    <main className="issue-page" dir="rtl">
      <Link to="/magazine" className="issue-back">
        بازگشت به نشریه‌ها
      </Link>
      {renderContent()}
    </main>
  );
}

export default MagazineIssuePage;
