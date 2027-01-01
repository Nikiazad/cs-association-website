import { apiRequest } from "./client";

const sampleEvents = [
  {
    title: "کارگاه گیت و گیت‌هاب",
    slug: "git-workshop",
    location: "سالن اجتماعات",
    starts_at: "2026-12-25T16:00:00+03:30",
    ends_at: "2026-12-25T19:00:00+03:30",
    cover_image: null,
    is_upcoming: true,
    description: "در این کارگاه مبانی گیت و کار تیمی با گیت‌هاب آموزش داده می‌شود.",
    registration_url: "https://example.com/register",
  },
  {
    title: "کارگاه آشنایی با پایتون",
    slug: "python-workshop",
    location: "آزمایشگاه دانشکده کامپیوتر",
    starts_at: "2027-01-10T10:00:00+03:30",
    ends_at: "2027-01-10T13:00:00+03:30",
    cover_image: null,
    is_upcoming: true,
    description: "آشنایی با زبان پایتون و انجام تمرین‌های عملی مقدماتی.",
    registration_url: "https://example.com/register-python",
  },
  {
    title: "نشست آزاد شبکه‌سازی",
    slug: "networking-meetup",
    location: "پارک علم و فناوری",
    starts_at: "2027-02-01T17:00:00+03:30",
    ends_at: null,
    cover_image: null,
    is_upcoming: true,
    description: "نشستی دوستانه برای آشنایی دانشجویان و فعالان حوزه‌ی فناوری.",
    registration_url: null,
  },
  {
    title: "مسابقه برنامه‌نویسی ACM",
    slug: "acm-contest",
    location: "دانشکده فنی",
    starts_at: "2026-11-15T09:00:00+03:30",
    ends_at: "2026-11-15T17:00:00+03:30",
    cover_image: null,
    is_upcoming: false,
    description: "مسابقه‌ی سالانه‌ی برنامه‌نویسی با تیم‌های سه‌نفره.",
    registration_url: null,
  },
  {
    title: "همایش امنیت سایبری",
    slug: "cyber-security-conf",
    location: "سالن همایش مرکزی",
    starts_at: "2026-10-01T09:00:00+03:30",
    ends_at: "2026-10-01T18:00:00+03:30",
    cover_image: null,
    is_upcoming: false,
    description: "همایش یک‌روزه با سخنرانی‌های تخصصی در حوزه‌ی امنیت.",
    registration_url: "https://example.com/register-security",
  },
  {
    title: "کارگاه مبانی لینوکس",
    slug: "linux-basics",
    location: "آزمایشگاه ۳",
    starts_at: "2026-08-20T10:00:00+03:30",
    ends_at: "2026-08-20T12:00:00+03:30",
    cover_image: null,
    is_upcoming: false,
    description: "آشنایی با خط فرمان و ابزارهای پایه‌ی لینوکس.",
    registration_url: null,
  },
];

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === "true";

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// GET /api/events/
export async function fetchEvents({ upcoming, page = 1 } = {}) {
  if (USE_MOCK_DATA) {
    await delay(500);

    let filtered = [...sampleEvents];
    if (upcoming === true) {
      filtered = filtered.filter((e) => e.is_upcoming === true);
    } else if (upcoming === false) {
      filtered = filtered.filter((e) => e.is_upcoming === false);
    }

    const pageSize = 3;
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const start = (page - 1) * pageSize;
    const results = filtered.slice(start, start + pageSize);

    return {
      count: total,
      results,
      total_pages: totalPages,
      current_page: page,
    };
  }

  let url = `/events/?page=${page}`;
  if (upcoming === true) url += "&upcoming=true";
  if (upcoming === false) url += "&upcoming=false";
  const data = await apiRequest(url);
  return {
    ...data,
    total_pages: Math.max(1, Math.ceil(data.count / 10)),
  };
}


// GET /api/events/?upcoming=true&page_size=3
export async function fetchUpcomingEvents() {
  if (USE_MOCK_DATA) {
    await delay(500);
    const upcoming = sampleEvents.filter((e) => e.is_upcoming).slice(0, 3);
    return {
      count: upcoming.length,
      next: null,
      previous: null,
      results: upcoming,
    };
  }
  return apiRequest("/events/?upcoming=true&page_size=3");
}

// GET /api/events/<slug>/
export async function fetchEventBySlug(slug) {
  if (USE_MOCK_DATA) {
    await delay(500);
    const event = sampleEvents.find((e) => e.slug === slug);
    if (!event) {
      throw new Error("رویداد پیدا نشد");
    }
    return event;
  }
  return apiRequest(`/events/${slug}/`);
}