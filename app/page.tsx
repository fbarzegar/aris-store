import type { Metadata } from "next";
import Hero from "../features/home/components/hero";
import Categories from "../features/home/components/categories";
import FeaturedProducts from "../features/home/components/featuredProducts";
import Journal from "../features/home/components/journal";

export const metadata: Metadata = {
  title: "چوب شأن | مبلمان و اکسسوری خانه",
  description: "مبلمان و اکسسوری‌های زیبا و ماندگار برای خانه شما.",
};

export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Journal />
    </main>
  );
}
