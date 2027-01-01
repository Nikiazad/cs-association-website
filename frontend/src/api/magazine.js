import { apiRequest } from "./client";

//داده‌های آزمایشی نشریه (
const mockIssues = [
  {
    title: "نشریه‌ی شماره‌ی ۳",
    slug: "issue-3",
    issue_number: 3,
    cover_image: null,
    published_at: "2026-12-30T10:00:00+03:30",
  },
  {
    title: "نشریه‌ی شماره‌ی ۲",
    slug: "issue-2",
    issue_number: 2,
    cover_image: "/magazine-issues/issue-1/assets/cover-image.jpg",
    published_at: "2026-11-30T10:00:00+03:30",
  },
  {
    title: "نشریه‌ی شماره‌ی ۱",
    slug: "issue-1",
    issue_number: 1,
    cover_image: "/magazine-issues/issue-1/assets/cover-image.jpg",
    published_at: "2026-10-31T10:00:00+03:30",
  },
];

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === "true";

// لیست شماره‌ها با صفحه‌بندی
export async function getIssues(page = 1) {
  if (USE_MOCK_DATA) {
    const pageSize = 2; // تا با ۳ شماره، صفحه‌بندی دیده شود
    const start = (page - 1) * pageSize;

    return {
      count: mockIssues.length,
      pageSize,
      results: mockIssues.slice(start, start + pageSize),
    };
  }

  const data = await apiRequest(`/magazine/?page=${page}`);
  return { ...data, pageSize: 10 };
}

// جزئیات یک شماره
export async function getIssueBySlug(slug) {
  if (USE_MOCK_DATA) {
    const issue = mockIssues.find((item) => item.slug === slug);

    if (!issue) {
      throw new Error("API Error: 404");
    }

    return { ...issue, entry_url: `/magazine-issues/${slug}/index.html` };
  }

  return apiRequest(`/magazine/${slug}/`);
}