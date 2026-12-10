import Categories from "./components/home/categories";
import FeaturedProducts from "./components/home/featuredProducts";
import Hero from "./components/home/hero";
import Journal from "./components/home/journal";

import type { Metadata } from "next";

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
