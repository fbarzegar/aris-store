import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function Categories() {
  const categories = [
    {
      id: 1,
      title: "مبلمان",
      slug: "/furniture",
      image: "/images/furnitures.jpg",
    },
    {
      id: 2,
      title: "اکسسوری",
      slug: "/accessories",
      image: "/images/accessory.jpg",
    },
  ];

  return (
    <section className="mt-3 p-3 lg:p-10">
      <div className="flex items-center gap-4">
        <span className="h-px flex-2 bg-primary" />
        <span className="text-lg font-bold text-foreground">
          مجموعه‌های منتخب ما
        </span>
        <span className="h-px flex-2 bg-primary" />
      </div>

      <div className="flex flex-col lg:flex-row p-5 mt-5 justify-center items-center gap-10">
        {categories.map((category) => (
          <div
            key={category.id}
            className="relative w-full lg:w-1/2 overflow-hidden rounded-2xl group"
          >
            <Image
              src={category.image}
              alt={category.title}
              width={850}
              height={250}
              className="h-90 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/20" />

            <div className="absolute bottom-6 right-6 flex flex-col items-start gap-3 text-white">
              <h3 className="text-2xl font-medium">{category.title}</h3>

              <Link
                href={category.slug}
                className="flex items-center gap-2 py-2 text-sm transition-all duration-300 hover:bg-background hover:px-5 hover:rounded-2xl hover:text-foreground"
              >
                مشاهده همه
                <FiArrowLeft size={16} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
