# API Contract

"قرار داد بین بک‌اند و فرانت‌اند"
 هر API دقیقا باید همین شکل را برگرداند. اگر چیزی عوض شد، همین فایل هم در همان PR تغییر داده شود.


 ## فهرست

| آدرس | وضعیت |
|---|---|
| `GET /api/health/` | ساخته شده |
| `GET /api/news/` و `GET /api/news/<slug>/` | مرحله ۲ |
| `GET /api/events/` و `GET /api/events/<slug>/` | مرحله ۲ |
| `GET /api/members/` | مرحله ۳ |
| `GET /api/magazine/` و `GET /api/magazine/<slug>/` | مرحله ۳ |
| `GET /api/auth/me/` | مرحله ۳ |
| `GET /api/professors/` | ساخته شده |
| `GET /api/gallery/` و `GET /api/gallery/<slug>/` | ساخته شده |
| `GET /api/honors/` | ساخته شده |


## قواعد کلی

- همه‌ی آدرس‌ها با `/api/` شروع می‌شوند.
- اسم فیلدها انگلیسی و به‌شکل `snake_case` است.
- تاریخ‌ها به‌صورت ISO 8601 با منطقه‌ی زمانی هستند، مثل `2026-12-20T10:00:00+03:30`.
- تصویر یک آدرس متنی است (مثل `/media/news/python.jpg`) یا `null` اگر تصویری نباشد.
- فیلدی که «می‌تواند خالی باشد» همیشه در پاسخ هست و در صورت خالی بودن مقدارش `null` است.
- فقط موارد منتشرشده (`is_published = true`) برگردانده می‌شوند.
- `slug` انگلیسی، با حروف کوچک و خط تیره است (مثل `python-workshop`) و یکتاست.
- لیست‌های صفحه‌بندی‌شده این شکل را دارند:
```json
{
  "count": 25,
  "next": "/api/news/?page=2",
  "previous": null,
  "results": []
}
```

- اندازه‌ی هر صفحه ۱۰ است. با `?page_size=3` می‌شود کمتر خواست (حداکثر ۵۰).
- خطاها: وضعیت HTTP مناسب (مثل ۴۰۴) و بدنه‌ی `{"detail": "..."}`.


## سلامت

`GET /api/health/`

```json
{ "status": "ok" }
```


## اخبار

`GET /api/news/` (جدیدترین اول، صفحه‌بندی‌شده)

هر عضو `results`به این شکل است:

```json
{
  "title": "برگزاری کارگاه پایتون",
  "slug": "python-workshop",
  "summary": "خلاصه‌ی کوتاه خبر",
  "cover_image": "/media/news/python.jpg",
  "published_at": "2026-12-20T10:00:00+03:30"
}
```

`GET /api/news/<slug>/`

همان فیلدهای بالا به‌علاوه‌ی (در صفحه جزئیات هر خبر):

```json
{ "body": "متن کامل خبر" }
```

اگر `slug` وجود نداشت یا منتشر نشده بود: `404`.


## رویدادها

`GET /api/events/` (صفحه‌بندی‌شده)

- پیش‌فرض: جدیدترین `starts_at` اول.
- `?upcoming=true`: فقط رویدادهای آینده، نزدیک‌ترین اول.
- `?upcoming=false`: فقط رویدادهای گذشته.

هر عضو `results`به این شکل است:

```json
{
  "title": "کارگاه گیت و گیت‌هاب",
  "slug": "git-workshop",
  "location": "سالن اجتماعات",
  "starts_at": "2026-12-25T16:00:00+03:30",
  "ends_at": "2026-12-25T19:00:00+03:30",
  "cover_image": null,
  "is_upcoming": true
}
```

`GET /api/events/<slug>/`

همان فیلدهای بالا به‌علاوه‌ی (در صفحه جزئیات هر رویداد):

```json
{
  "description": "توضیح کامل رویداد",
  "registration_url": "https://example.com/register"
}
```

`ends_at`، `cover_image` و `registration_url` می‌توانند `null` باشند. `is_upcoming` درست است اگر `starts_at` از الان به بعد باشد.


## استادان

`GET /api/professors/`

بدون صفحه‌بندی؛ فقط استادان فعال، به ترتیب order و سپس name.

یک آرایه‌ی ساده:

```json
[
  {
    "id": 1,
    "name": "نام استاد",
    "academic_rank": "Associate Professor",
    "photo": "/media/professors/1.jpg",
    "bio": "توضیحات استاد",
    "research_interests": "Artificial Intelligence"
  }
]
```

`photo` می‌تواند `null` باشد. فقط استادانی برگردانده می‌شوند که `is_active = true` داشته باشند.


## اعضا

`GET /api/members/` (بدون صفحه‌بندی؛ فقط اعضای فعال، به ترتیب `order`)

یک آرایه‌ی ساده:

```json
[
  {
    "id": 1,
    "name": "نام عضو",
    "title": "دبیر انجمن",
    "photo": "/media/members/1.jpg",
    "bio": "توضیح کوتاه",
    "is_board": true
  }
]
```

`photo` می‌تواند `null` باشد. فرانت بر اساس `is_board` بخش «هیئت مدیره» را از بقیه جدا می‌کند.


## نشریه

`GET /api/magazine/` (صفحه‌بندی‌شده، جدیدترین شماره اول)

هر عضو `results`به این شکل است:

```json
{
  "title": "نشریه‌ی شماره‌ی ۱",
  "slug": "issue-1",
  "issue_number": 1,
  "cover_image": "/media/magazine/issue-1.jpg",
  "published_at": "2026-12-30T10:00:00+03:30"
}
```

`GET /api/magazine/<slug>/`

همان فیلدهای بالا به‌علاوه‌ی (در صفحه جزئیات هر مجله):

```json
{ "entry_url": "/magazine-issues/issue-1/index.html" }
```


## گالری

`GET /api/gallery/` (صفحه‌بندی‌شده؛ فقط آلبوم‌های منتشرشده، جدیدترین تاریخ رویداد اول)

هر عضو `results` به این شکل است:

```json
{
  "id": 1,
  "title": "تصاویر کارگاه پایتون",
  "slug": "python-workshop",
  "description": "تصاویر مربوط به کارگاه پایتون",
  "cover_image": "/media/gallery/covers/python.jpg",
  "event_date": "2026-12-20",
  "photos_count": 5
}
```

`GET /api/gallery/<slug>/`

همان فیلدهای بالا به‌علاوه‌ی فهرست عکس‌های آلبوم:

```json
{
  "id": 1,
  "title": "تصاویر کارگاه پایتون",
  "slug": "python-workshop",
  "description": "تصاویر مربوط به کارگاه پایتون",
  "cover_image": "/media/gallery/covers/python.jpg",
  "event_date": "2026-12-20",
  "photos_count": 5,
  "photos": [
    {
      "id": 1,
      "image": "/media/gallery/photos/python-1.jpg",
      "caption": "تصویر اول کارگاه",
      "order": 1
    }
  ]
}
```

- فقط آلبوم‌هایی که `is_published = true` دارند نمایش داده می‌شوند.
- عکس‌ها بر اساس `order` و سپس زمان ایجاد مرتب می‌شوند.
- `cover_image` و `event_date` می‌توانند `null` باشند.
- `description` و `caption` در صورت خالی بودن رشته‌ی خالی هستند.
- اگر آلبوم وجود نداشته باشد یا منتشر نشده باشد، پاسخ `404` است.
- `photos_count` تعداد عکس‌های هر آلبوم را نشان می‌دهد.



## کاربر فعلی

`GET /api/auth/me/`

بدون ورود:

```json
{ "is_authenticated": false }
```

بعد از ورود:

```json
{ "is_authenticated": true, "username": "niki", "is_staff": true }
```


## استفاده در صفحه‌ی اصلی

- آخرین اخبار: `GET /api/news/?page_size=3`
- رویدادهای نزدیک: `GET /api/events/?upcoming=true&page_size=3`

## افتخارات
`GET /api/honors/` (صفحه‌بندی‌شده؛ فقط افتخارات منتشرشده، جدیدترین تاریخ اول)
هر عضو results به شکل زیر است :
```json
{
  "id": 1,
  "title": "Programming Contest",
  "description": "First place",
  "date": "2026-12-29",
  "image": null
}
```
- فقط افتخاراتی که is_published = true دارند نمایش داده می‌شه  
- افتخارات بر اساس جدیدترین date و در صورت یکسان بودن تاریخ، بر اساس order مرتب می‌شوند
- image می‌تواند null باشد
- description در صورت خالی بودن رشته‌ی خالی است