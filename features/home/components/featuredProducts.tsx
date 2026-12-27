import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import SectionDivider from "@/components/shared/sectionDivider";

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      title: "مبلمان",
      images: ["/images/furnitures.jpg", "/images/classicFurniture.jpg"],
    },
    {
      id: 2,
      title: "اکسسوری",
      images: ["/images/furnitures.jpg", "/images/classicFurniture.jpg"],
    },
    {
      id: 3,
      title: "اکسسوری",
      images: ["/images/furnitures.jpg", "/images/classicFurniture.jpg"],
    },
    {
      id: 4,
      title: "اکسسوری",
      images: ["/images/furnitures.jpg", "/images/classicFurniture.jpg"],
    },
  ];

  return (
    <section className="px-3 lg:px-10">
      <SectionDivider title="محبوب ترین‌ها" />

      <div className="flex flex-row justify-between items-center my-5 lg:px-1">
        <h2 className="text:lg lg:text-xl font-bold text-foreground">
          انتخاب‌هایی برای زندگی زیباتر
        </h2>
        <Button size="lg">
          مشاهده همه
          <FiArrowLeft size={20} />
        </Button>
      </div>

      <div className="my-5 grid grid-cols-2 gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group block min-w-0"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl md:rounded-2xl">
              <Image
                src={product.images[0]}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-opacity duration-500 group-hover:opacity-0"
              />

              <Image
                src={product.images[1]}
                alt={`${product.title} - نمای دوم`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
