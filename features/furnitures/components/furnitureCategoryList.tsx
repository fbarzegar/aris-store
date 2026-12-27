import ProductCard from "@/components/shared/productCard";
import { furnitureProducts } from "../data/products";

type Props = {
  category: {
    slug: string;
    title: string;
  };
};

export default function FurnitureCategoryList({ category }: Props) {
  const products =
    furnitureProducts[category.slug as keyof typeof furnitureProducts] ?? [];

  return (
    <section className="my-16">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-[#493c31]">
          محصولات {category.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            image={product.image}
            price={product.price}
          />
        ))}
      </div>
    </section>
  );
}
