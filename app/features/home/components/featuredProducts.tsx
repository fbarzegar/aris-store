import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/app/components/ui/button";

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
      <div className="flex items-center gap-4">
        <span className="h-px flex-2 bg-primary" />
        <span className="text-lg font-bold text-foreground">محبوب ترین‌ها</span>
        <span className="h-px flex-2 bg-primary" />
      </div>

      <div className="flex flex-row justify-between items-center my-5 lg:px-1">
        <h2 className="text:lg lg:text-xl font-bold text-foreground">
          انتخاب‌هایی برای زندگی زیباتر
        </h2>
        <Button size="lg">
          مشاهده همه
          <FiArrowLeft size={20} />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 my-5 gap-5">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group block min-w-0"
          >
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl">
              <Image
                src={product.images[0]}
                alt={product.title}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-opacity duration-500 group-hover:opacity-0"
              />

              <Image
                src={product.images[1]}
                alt={`${product.title} - نمای دوم`}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
