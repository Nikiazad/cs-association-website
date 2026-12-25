import { CONTEST_URL, ONLINE_CONTEST_URL } from "../../config";
import "./ContestLinks.css";

const links = [
  { title: "مسابقه", url: CONTEST_URL },
  { title: "مسابقه‌ی آنلاین", url: ONLINE_CONTEST_URL },
];

function ContestLinks() {
  return (
    <div className="contest-links" dir="rtl">
      {links.map((link) => (
        <a
          key={link.url}
          className="contest-links-card"
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.title}
        </a>
      ))}
    </div>
  );
}

export default ContestLinks;
