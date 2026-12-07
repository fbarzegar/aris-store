import Categories from "./components/home/categories";
import Hero from "./components/home/hero";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Categories />
      {/* <p>{t("home")}</p> */}
    </div>
  );
}
