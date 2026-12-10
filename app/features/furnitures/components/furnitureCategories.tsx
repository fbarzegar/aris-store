import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function FurnitureCategories() {
  const categories = [
    {
      id: 1,
      title: "مبل راحتی",
      image: "/images/furniture/sofa.jpg",
      slug: "comfortable",
    },
    {
      id: 2,
      title: "مبل کلاسیک",
      image: "/images/furniture/classicModel.jpg",
      slug: "classic",
    },
    {
      id: 3,
      title: "میز و صندلی",
      image: "/images/furniture/dining.jpg",
      slug: "dining",
    },
  ];

  return (
    <section className="px-3 py-8 lg:px-15">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-foreground lg:text-2xl">
          مجموعه‌های مبلمان
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          انتخابی متناسب با سبک و فضای خانه شما
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/furniture?category=${category.slug}`}
            className="group flex min-h-50 overflow-hidden rounded-2xl bg-[#e8ddce]"
          >
            <div className="relative w-[65%]">
              <Image
                src={category.image}
                alt={category.title}
                fill
                sizes="(max-width: 1024px) 55vw, 18vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-center p-4 lg:p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-foreground lg:text-lg">
                  {category.title}
                </h3>

                <FiArrowLeft
                  size={20}
                  className="shrink-0 text-primary transition-transform duration-300 group-hover:-translate-x-1"
                />
              </div>

              <span className="mt-4 text-[10px] tracking-widest text-[#8b735e]">
                COLLECTION 0{category.id}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
