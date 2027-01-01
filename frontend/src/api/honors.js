import { apiRequest } from "./client";

// داده‌های آزمایشی افتخارات
const mockHonors = [
  {
    id: 1,
    title: "کسب رتبه برتر در مسابقات برنامه‌نویسی",
    description: "کسب رتبه برتر توسط اعضای انجمن علمی کامپیوتر در مسابقات برنامه‌نویسی دانشجویی.",
    date: "2026-05-15",
    image: null,
  },
  {
    id: 2,
    title: "برگزاری موفق کارگاه هوش مصنوعی",
    description: "برگزاری کارگاه آموزشی هوش مصنوعی با استقبال دانشجویان علاقه‌مند.",
    date: "2026-04-20",
    image: null,
  },
  {
    id: 3,
    title: "موفقیت در جشنواره علمی دانشگاه",
    description: "درخشش اعضای انجمن در جشنواره علمی و پژوهشی دانشگاه.",
    date: "2026-03-10",
    image: null,
  },
  {
    id: 4,
    title: "کسب مقام در مسابقات طراحی وب",
    description: "کسب مقام در رقابت‌های طراحی وب دانشجویی.",
    date: "2026-02-18",
    image: null,
  },
  {
    id: 5,
    title: "تقدیر از فعالیت‌های آموزشی انجمن",
    description: "تقدیر از تلاش‌های انجمن علمی کامپیوتر در برگزاری برنامه‌های آموزشی.",
    date: "2026-01-12",
    image: null,
  },
  {
    id: 6,
    title: "همکاری در رویدادهای علمی",
    description: "مشارکت اعضای انجمن در برگزاری رویدادها و برنامه‌های علمی دانشگاه.",
    date: "2025-12-05",
    image: null,
  },
];

const USE_MOCK_DATA = true;

// دریافت افتخارات با صفحه‌بندی
export async function getHonors(page = 1) {
  if (USE_MOCK_DATA) {
    const pageSize = 3;
    const startIndex = (page - 1) * pageSize;
    const results = mockHonors.slice(startIndex, startIndex + pageSize);

    return {
      count: mockHonors.length,
      pageSize,
      next:
        startIndex + pageSize < mockHonors.length
          ? `/honors/?page=${page + 1}`
          : null,
      previous: page > 1 ? `/honors/?page=${page - 1}` : null,
      results,
    };
  }

  const data = await apiRequest(`/honors/?page=${page}&page_size=3`);

  return {
    ...data,
    pageSize: 3,
  };
}