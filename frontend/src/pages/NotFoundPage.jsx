import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main>
      <h1>صفحه‌ی مورد نظر پیدا نشد</h1>
      <Link to="/">بازگشت به صفحه‌ی اصلی</Link>
    </main>
  );
}

export default NotFoundPage;