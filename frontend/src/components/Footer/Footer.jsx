import { Link } from "react-router-dom";
import "./Footer.css";

function Footer({
  associationName = "انجمن علمی کامپیوتر",
  universityName = "دانشگاه بین‌المللی قم",
  description = "فضایی برای یادگیری، همکاری و رشد علمی علاقه‌مندان به علوم کامپیوتر.",
  email = "",
}) {
  return (
    <footer className="footer" dir="rtl">

      <div className="footer-container">

        {/* ستون اول: معرفی انجمن */}
        <div className="footer-column footer-about">
          <h2>{associationName}</h2>
          <p>{description}</p>
          <span>{universityName}</span>
        </div>

        {/* ستون دوم: دسترسی سریع */}
        <div className="footer-column">
          <h3>دسترسی سریع</h3>
          <ul>
            <li><Link to="/">صفحه اصلی</Link></li>
            <li><Link to="/about">درباره ما</Link></li>
            <li><Link to="/news">اخبار</Link></li>
            <li><Link to="/events">رویدادها</Link></li>
          </ul>
        </div>

        {/* ستون سوم: ارتباط با ما */}
        <div className="footer-column">
          <h3>ارتباط با ما</h3>
          <p>
            {email || "اطلاعات تماس به‌زودی اضافه می‌شود"}
          </p>
        </div>

        {/* ستون چهارم: شبکه‌های اجتماعی */}
        <div className="footer-column">
          <h3>شبکه‌های اجتماعی</h3>
          <ul>
            <li>اینستاگرام</li>
            <li>تلگرام</li>
          </ul>
        </div>

      </div>

      {/* نوار پایینی */}
      <div className="footer-bottom">
        <p>
          © تمامی حقوق متعلق به {associationName} است.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
