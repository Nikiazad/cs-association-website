import { apiRequest } from "./client";

export const USE_MOCK_DATA = true;

const sampleProfessors = [
  {
    id: 1,
    name: "دکتر نمونه اول",
    academic_rank: "استاد",
    photo: "/media/professors/sample1.jpg",
    bio: "بیوگرافی نمونه‌ی استاد اول. این متن ساختگی است.",
    research_interests: ["هوش مصنوعی", "یادگیری ماشین"],
  },
  {
    id: 2,
    name: "دکتر نمونه دوم",
    academic_rank: "دانشیار",
    photo: "/media/professors/sample2.jpg",
    bio: "بیوگرافی نمونه‌ی استاد دوم.",
    research_interests: ["شبکه‌های کامپیوتری", "امنیت"],
  },
  {
    id: 3,
    name: "دکتر نمونه سوم",
    academic_rank: "استادیار",
    photo: null,
    bio: "بیوگرافی نمونه‌ی استاد سوم.",
    research_interests: ["پایگاه داده", "بازیابی اطلاعات"],
  },
  {
    id: 4,
    name: "دکتر نمونه چهارم",
    academic_rank: "استاد",
    photo: "/media/professors/sample4.jpg",
    bio: "بیوگرافی نمونه‌ی استاد چهارم.",
    research_interests: ["مهندسی نرم‌افزار"],
  },
  {
    id: 5,
    name: "دکتر نمونه پنجم",
    academic_rank: "دانشیار",
    photo: "/media/professors/sample5.jpg",
    bio: "بیوگرافی نمونه‌ی استاد پنجم.",
    research_interests: ["سیستم‌های توزیع‌شده", "رایانش ابری"],
  },
];

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchProfessors() {
  if (USE_MOCK_DATA) {
    await delay(500);
    return sampleProfessors;
  }
  return apiRequest("/professors/");
}