
import { apiRequest } from "./client";

// داده‌های آزمایشی اخبار
const mockNews = [
  {
    title: "برگزاری کارگاه آموزش پایتون",
    slug: "python-workshop",
    summary: "کارگاه مقدماتی آموزش برنامه‌نویسی پایتون برگزار می‌شود.",
    cover_image: null,
    published_at: "2026-12-10T10:00:00+03:30",
  },
  {
    title: "مسابقه برنامه‌نویسی دانشجویی",
    slug: "student-programming-contest",
    summary: "دانشجویان علاقه‌مند می‌توانند در مسابقه برنامه‌نویسی شرکت کنند.",
    cover_image: null,
    published_at: "2026-12-09T12:00:00+03:30",
  },
  {
    title: "دوره مقدماتی طراحی وب",
    slug: "web-design-course",
    summary: "دوره آموزشی طراحی وب با HTML و CSS برگزار خواهد شد.",
    cover_image: null,
    published_at: "2026-12-08T09:30:00+03:30",
  },
  {
    title: "جلسه آشنایی با هوش مصنوعی",
    slug: "ai-introduction-session",
    summary: "در این جلسه با مفاهیم اولیه و کاربردهای هوش مصنوعی آشنا می‌شویم.",
    cover_image: null,
    published_at: "2026-12-07T15:00:00+03:30",
  },
  {
    title: "نشست تخصصی امنیت سایبری",
    slug: "cybersecurity-session",
    summary: "نشستی برای آشنایی با مفاهیم پایه امنیت سایبری برگزار می‌شود.",
    cover_image: null,
    published_at: "2026-12-06T11:00:00+03:30",
  },
  {
    title: "آغاز فعالیت انجمن علمی کامپیوتر",
    slug: "computer-science-association",
    summary: "برنامه‌ها و فعالیت‌های جدید انجمن علمی کامپیوتر اعلام شد.",
    cover_image: null,
    published_at: "2026-12-05T08:00:00+03:30",
  },
];

// انتخاب منبع داده
const USE_MOCK_DATA = true;

// دریافت اخبار
export async function getNews() {
  if (USE_MOCK_DATA) {
    return {
      count: mockNews.length,
      next: null,
      previous: null,
      results: mockNews,
    };
  }

  return apiRequest("/news/");
}
