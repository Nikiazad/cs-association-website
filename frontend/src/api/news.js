
import { apiRequest } from "./client";

// داده‌های آزمایشی اخبار
const mockNews = [
  {
    title: "برگزاری کارگاه آموزش پایتون",
    slug: "python-workshop",
    summary: "کارگاه مقدماتی آموزش برنامه‌نویسی پایتون برگزار می‌شود.",
    body: "انجمن علمی کامپیوتر دانشگاه قم کارگاه مقدماتی آموزش برنامه‌نویسی پایتون را برگزار می‌کند. در این کارگاه، شرکت‌کنندگان با مفاهیم اولیه برنامه‌نویسی، متغیرها، شرط‌ها، حلقه‌ها و توابع در پایتون آشنا خواهند شد.",
    cover_image: null,
    published_at: "2026-12-10T10:00:00+03:30",
  },
  {
    title: "مسابقه برنامه‌نویسی دانشجویی",
    slug: "student-programming-contest",
    summary: "دانشجویان علاقه‌مند می‌توانند در مسابقه برنامه‌نویسی شرکت کنند.",
    body: "انجمن علمی کامپیوتر مسابقه برنامه‌نویسی دانشجویی را با هدف تقویت مهارت حل مسئله و افزایش تجربه عملی دانشجویان برگزار می‌کند. علاقه‌مندان می‌توانند در این رویداد شرکت کرده و توانایی‌های برنامه‌نویسی خود را محک بزنند.",
    cover_image: null,
    published_at: "2026-12-09T12:00:00+03:30",
  },
  {
    title: "دوره مقدماتی طراحی وب",
    slug: "web-design-course",
    summary: "دوره آموزشی طراحی وب با HTML و CSS برگزار خواهد شد.",
    body: "در این دوره آموزشی، شرکت‌کنندگان با اصول طراحی صفحات وب آشنا می‌شوند. مباحث دوره شامل ساختار صفحات با HTML، استایل‌دهی با CSS و آشنایی با اصول اولیه طراحی رابط کاربری خواهد بود.",
    cover_image: null,
    published_at: "2026-12-08T09:30:00+03:30",
  },
  {
    title: "جلسه آشنایی با هوش مصنوعی",
    slug: "ai-introduction-session",
    summary: "در این جلسه با مفاهیم اولیه و کاربردهای هوش مصنوعی آشنا می‌شویم.",
    body: "این جلسه با هدف آشنایی دانشجویان با مفاهیم پایه هوش مصنوعی برگزار می‌شود. در این برنامه، کاربردهای هوش مصنوعی در حوزه‌های مختلف و مسیرهای یادگیری این فناوری معرفی خواهند شد.",
    cover_image: null,
    published_at: "2026-12-07T15:00:00+03:30",
  },
  {
    title: "نشست تخصصی امنیت سایبری",
    slug: "cybersecurity-session",
    summary: "نشستی برای آشنایی با مفاهیم پایه امنیت سایبری برگزار می‌شود.",
    body: "در این نشست، مفاهیم پایه امنیت سایبری، اهمیت حفاظت از اطلاعات و برخی از چالش‌های امنیتی دنیای دیجیتال بررسی می‌شوند. این برنامه فرصتی برای آشنایی بیشتر دانشجویان با حوزه امنیت اطلاعات است.",
    cover_image: null,
    published_at: "2026-12-06T11:00:00+03:30",
  },
  {
    title: "آغاز فعالیت انجمن علمی کامپیوتر",
    slug: "computer-science-association",
    summary: "برنامه‌ها و فعالیت‌های جدید انجمن علمی کامپیوتر اعلام شد.",
    body: "انجمن علمی کامپیوتر دانشگاه قم برنامه‌های جدیدی برای فعالیت‌های آموزشی و علمی دانشجویان در نظر گرفته است. این برنامه‌ها شامل کارگاه‌ها، نشست‌های تخصصی و رویدادهای مرتبط با علوم کامپیوتر خواهند بود.",
    cover_image: null,
    published_at: "2026-12-05T08:00:00+03:30",
  },
];

// انتخاب منبع داده
const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === "true";

// دریافت اخبار با صفحه‌بندی
export async function getNews(page = 1) {
  if (USE_MOCK_DATA) {
    const pageSize = 3;
    const startIndex = (page - 1) * pageSize;
    const results = mockNews.slice(startIndex, startIndex + pageSize);

    return {
      count: mockNews.length,
      pageSize,
      next:
        startIndex + pageSize < mockNews.length
          ? `/news/?page=${page + 1}`
          : null,
      previous: page > 1 ? `/news/?page=${page - 1}` : null,
      results,
    };
  }

  const data = await apiRequest(`/news/?page=${page}`);

  return {
    ...data,
    pageSize: 10,
  };
}

// دریافت جزئیات یک خبر با استفاده از slug
export async function getNewsBySlug(slug) {
  if (USE_MOCK_DATA) {
    const news = mockNews.find((item) => item.slug === slug);

    if (!news) {
      throw new Error("خبر موردنظر پیدا نشد.");
    }

    return news;
  }

  return apiRequest(`/news/${slug}/`);
}
