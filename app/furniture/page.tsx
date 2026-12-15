import FurnitureCategories from "../../features/furnitures/components/furnitureCategories";
import FurnitureProduct from "../../features/furnitures/components/furnitureProduct";
import FurnitureIntro from "../../features/furnitures/components/intro";

export default function FurniturePage() {
  return (
    <main className="min-h-screen">
      <FurnitureIntro />
      <FurnitureCategories />
      <FurnitureProduct />
    </main>
  );
}
