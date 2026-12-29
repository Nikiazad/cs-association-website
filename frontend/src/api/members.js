import { apiRequest } from "./client";

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === "true";

// آواتار SVG ساده و غیرواقعی (بدون نیاز به اینترنت و بدون عکس واقعی)
const sampleAvatar =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'><rect width='96' height='96' fill='%23e0e7ff'/><circle cx='48' cy='34' r='16' fill='%236366f1'/><path d='M18 82c6-14 18-20 30-20s24 6 30 20' fill='%236366f1'/></svg>";

const sampleMembers = [
  {
    id: 1,
    name: "عضو نمونه ۱",
    title: "رئیس هیئت مدیره",
    photo: sampleAvatar,
    bio: "توضیح نمونه‌ی عضو اول.",
    is_board: true,
  },
  {
    id: 2,
    name: "عضو نمونه ۲",
    title: "نایب‌رئیس",
    photo: sampleAvatar,
    bio: "توضیح نمونه‌ی عضو دوم.",
    is_board: true,
  },
  {
    id: 3,
    name: "عضو نمونه ۳",
    title: "دبیر هیئت مدیره",
    photo: null,
    bio: "توضیح نمونه‌ی عضو سوم.",
    is_board: true,
  },
  {
    id: 4,
    name: "عضو نمونه ۴",
    title: "عضو عادی",
    photo: sampleAvatar,
    bio: "",
    is_board: false,
  },
  {
    id: 5,
    name: "عضو نمونه ۵",
    title: "عضو عادی",
    photo: sampleAvatar,
    bio: "توضیح نمونه‌ی عضو پنجم.",
    is_board: false,
  },
  {
    id: 6,
    name: "عضو نمونه ۶",
    title: "عضو عادی",
    photo: sampleAvatar,
    bio: "توضیح نمونه‌ی عضو ششم.",
    is_board: false,
  },
];

export async function getMembers() {
  if (USE_MOCK_DATA) {
    return sampleMembers;
  }
  return apiRequest("/members/");
}