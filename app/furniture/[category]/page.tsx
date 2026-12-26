import { notFound } from "next/navigation";
import Image from "next/image";
import { furnitureCategories } from "@/features/furnitures/data/categries";
import Breadcrumb from "@/components/shared/breadcrumb";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

export default async function FurnitureCategoryPage({ params }: Props) {
  const { category } = await params;

  const categoryData =
    furnitureCategories[category as keyof typeof furnitureCategories];

  if (!categoryData) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <Breadcrumb
        items={[
          { label: "مبلمان", href: "/furniture" },
          { label: categoryData.title },
        ]}
      />

      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">
            {categoryData.title}
          </h1>

          <p className="mt-4 leading-8 text-muted-foreground">
            {categoryData.description}
          </p>
        </div>

        <div className="relative aspect-video overflow-hidden rounded-2xl">
          <Image
            src={categoryData.image}
            alt={categoryData.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>
    </main>
  );
}
