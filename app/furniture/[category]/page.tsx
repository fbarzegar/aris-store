import { notFound } from "next/navigation";
import Image from "next/image";
import { furnitureCategories } from "@/features/furnitures/data/categries";
import Breadcrumb from "@/components/shared/breadcrumb";
import FurnitureCategoryList from "@/features/furnitures/components/furnitureCategoryList";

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
    <main className="min-h-screen px-3 lg:mx-15 py-6">
      <Breadcrumb
        items={[
          { label: "مبلمان", href: "/furniture" },
          { label: categoryData.title },
        ]}
      />

      <section className="relative flex flex-col my-10 min-h-87.5 overflow-hidden rounded-3xl bg-gray-100">
        <div className="relative z-10 flex min-h-87.5 items-center px-10 py-12 md:w-1/2">
          <div>
            <h1 className="text-3xl font-semibold text-[#493c31]">
              {categoryData.title}
            </h1>

            <p className="hidden md:block mt-4 max-w-md leading-8 text-[#8b735e]">
              {categoryData.description}
            </p>
          </div>
        </div>

        <div className="absolute inset-y-0 left-0 w-1/2 ">
          <Image
            src={categoryData.image}
            alt={categoryData.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      </section>

      <FurnitureCategoryList category={categoryData} />
    </main>
  );
}
