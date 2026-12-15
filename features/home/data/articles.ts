export type Article = {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: number;
};

export const articles: Article[] = [
  {
    id: 1,
    slug: "furniture-for-small-homes",
    title: "چطور برای خانه‌های کوچک مبلمان مناسب انتخاب کنیم؟",
    category: "راهنمای خرید",
    excerpt:
      "انتخاب مبلمان برای فضای کوچک فقط به ابعاد آن محدود نمی‌شود. تناسب اندازه، مسیر رفت‌وآمد و چندمنظوره بودن وسایل اهمیت زیادی دارد.",
    image: "/images/journal/small-home.jpg",
    readTime: 5,
  },
  {
    id: 2,
    slug: "natural-wood-vs-engineered-wood",
    title: "چوب طبیعی یا مصنوعی؟ تفاوت‌ها را بشناسیم",
    category: "شناخت متریال",
    excerpt:
      "با ویژگی‌های چوب طبیعی، MDF و نئوپان آشنا شویم و تفاوت آن‌ها را از نظر ساختار، ظاهر و نگهداری بررسی کنیم.",
    image: "/images/journal/wood.png",
    readTime: 6,
  },
  {
    id: 3,
    slug: "color-harmony-in-interior-design",
    title: "چگونه رنگ‌ها را در دکوراسیون خانه هماهنگ کنیم؟",
    category: "ایده دکوراسیون",
    excerpt:
      "با شناخت رنگ‌های مناسب، فضای دلنشین، آرام و متعادلی در خانه ایجاد کنیم.",
    image: "/images/journal/color-harmuny.jpg",
    readTime: 4,
  },
  {
    id: 4,
    slug: "accessories-and-home-decoration",
    title: "اکسسوری‌ها چطور به فضای خانه شخصیت می‌دهند؟",
    category: "سبک زندگی",
    excerpt:
      "با چند انتخاب ساده، ظاهر خانه را متحول کنیم و میان وسایل تزئینی و فضای اطراف هماهنگی ایجاد کنیم.",
    image: "/images/journal/accessories.jpg",
    readTime: 4,
  },
];
