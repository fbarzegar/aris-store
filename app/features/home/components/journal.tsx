import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import { FaRegClock } from "react-icons/fa";
import { articles } from "../data/articles";

export default function Journal() {
  const [featuredArticle, ...otherArticles] = articles;

  return (
    <section className="px-3 py-10 lg:px-10">
      <div className="flex items-center gap-4">
        <span className="h-px flex-2 bg-primary" />
        <span className="text-lg font-bold text-foreground">مجله چوب شأن</span>
        <span className="h-px flex-2 bg-primary" />
      </div>

      <div className="text-center my-8">
        <h2 className="text-xl font-bold text-foreground lg:text-2xl">
          الهام‌هایی برای زندگی زیباتر
        </h2>

        <p className="mt-3 text-sm text-muted-foreground">
          ایده‌ها و راهنماهایی برای انتخاب بهتر و ساختن فضایی دلنشین
        </p>
      </div>

      <div
        dir="ltr"
        className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_1fr]"
      >
        <article
          dir="rtl"
          className="overflow-hidden rounded-2xl border border-border bg-card"
        >
          <Link href={`/journal/${featuredArticle.slug}`}>
            <div className="relative aspect-[2.3/1] overflow-hidden">
              <Image
                src={featuredArticle.image}
                alt={featuredArticle.title}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </Link>

          <div className="p-5 lg:p-7">
            <span className="text-sm text-primary">
              {featuredArticle.category}
            </span>

            <h3 className="mt-3 text-xl font-bold leading-9 text-foreground lg:text-2xl">
              {featuredArticle.title}
            </h3>

            <p className="mt-3 line-clamp-2 text-sm leading-7 text-muted-foreground">
              {featuredArticle.excerpt}
            </p>

            <div className="mt-6 flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <FaRegClock size={16} />
                {featuredArticle.readTime} دقیقه مطالعه
              </span>

              <Link
                href={`/journal/${featuredArticle.slug}`}
                className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                ادامه مطلب
                <FiArrowLeft size={17} />
              </Link>
            </div>
          </div>
        </article>

        <div className="flex flex-col gap-5">
          {otherArticles.map((article) => (
            <article
              key={article.id}
              dir="rtl"
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card sm:flex-row"
            >
              <Link
                href={`/journal/${article.slug}`}
                className="relative aspect-4/3 sm:aspect-auto sm:w-2/5 sm:shrink-0"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-4 lg:p-5">
                <div>
                  <span className="text-xs text-primary">
                    {article.category}
                  </span>

                  <h3 className="mt-2 text-base font-bold leading-7 text-foreground">
                    {article.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-6 text-muted-foreground">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <FaRegClock size={14} />
                    {article.readTime} دقیقه
                  </span>

                  <Link
                    href={`/journal/${article.slug}`}
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    ادامه مطلب
                    <FiArrowLeft size={15} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
