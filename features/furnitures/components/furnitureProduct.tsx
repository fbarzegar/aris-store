import SectionDivider from "@/components/shared/sectionDivider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FurnitureFilters from "./furnitureFilters";
import ProductCard from "@/components/shared/productCard";
import EmptyState from "@/components/shared/emptyState";

const sortOptions = [
  { label: "جدیدترین", value: "newest" },
  { label: "ارزان‌ترین", value: "price-asc" },
  { label: "گران‌ترین", value: "price-desc" },
  { label: "محبوب‌ترین", value: "popular" },
];

// mock data
const products = [
  {
    id: 1,
    title: "مبل راحتی آریا",
    image: "/images/classicFurniture.jpg",
    price: 45000000,
    oldPrice: 52000000,
  },
  {
    id: 2,
    title: "مبل مدرن لنا",
    image: "/images/furnitures.jpg",
    price: 38000000,
  },
  {
    id: 3,
    title: "مبل مینیمال رستا",
    image: "/images/classicFurniture.jpg",
    price: 42000000,
  },
  {
    id: 4,
    title: "مبل کلاسیک آوا",
    image: "/images/furniture.jpg",
    price: 56000000,
  },
  {
    id: 5,
    title: "مبل راحتی آریا",
    image: "/images/classicFurniture.jpg",
    price: 45000000,
    oldPrice: 52000000,
  },
  {
    id: 6,
    title: "مبل مدرن لنا",
    image: "/images/furnitures.jpg",
    price: 38000000,
  },
  {
    id: 7,
    title: "مبل مینیمال رستا",
    image: "/images/classicFurniture.jpg",
    price: 42000000,
  },
  {
    id: 8,
    title: "مبل کلاسیک آوا",
    image: "/images/furniture.jpg",
    price: 56000000,
  },
];

export default function FurnitureProductGrid() {
  return (
    <section className="px-3 py-10 lg:px-15">
      <SectionDivider title="همه محصولات مبلمان" />

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[360px_1fr]">
        <aside>
          <h3 className="text-lg font-bold">فیلتر محصولات</h3>
          <FurnitureFilters />
        </aside>

        <div>
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">۱۲ محصول</p>

            <div className="flex items-center">
              <span className="text-sm text-muted-foreground mx-1">
                مرتب‌سازی:
              </span>
              <Select defaultValue="ارزان‌ترین">
                <SelectTrigger className="w-37.5">
                  <SelectValue placeholder="مرتب‌سازی" />
                </SelectTrigger>

                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.label}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-10">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="محصولی یافت نشد"
              description="متأسفانه محصولی مطابق با فیلترهای انتخاب‌شده پیدا نکردیم. ."
            />
          )}
        </div>
      </div>
    </section>
  );
}
