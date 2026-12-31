import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button/Button";
import "./NotFoundPage.css";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <main className="not-found-page" dir="rtl">
      <div className="not-found-content">

        <svg
          className="not-found-icon"
          viewBox="0 0 96 96"
          aria-hidden="true"
        >
          <path
            d="M27 12h29l16 16v56H27z"
            fill="#eff6ff"
            stroke="#2563eb"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M56 12v17h16"
            fill="none"
            stroke="#2563eb"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M39 44c0-6 5-10 11-10s11 4 11 10c0 7-11 8-11 17"
            fill="none"
            stroke="#2563eb"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="50" cy="69" r="2.5" fill="#2563eb" />
        </svg>

        <h1>صفحه‌ی مورد نظر پیدا نشد</h1>

        <p>
          ممکن است آدرس واردشده اشتباه باشد یا صفحه مورد نظر وجود نداشته باشد.
        </p>

        <Button
          label="بازگشت به صفحه‌ی اصلی"
          onClick={() => navigate("/")}
        />

        <nav className="not-found-links" aria-label="صفحات مرتبط">
          <Link to="/news">اخبار</Link>
          <Link to="/events">رویدادها</Link>
        </nav>

      </div>
    </main>
  );
}

export default NotFoundPage;