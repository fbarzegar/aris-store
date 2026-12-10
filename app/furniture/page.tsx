import FurnitureCategories from "../features/furnitures/components/furnitureCategories";
import FurnitureIntro from "../features/furnitures/components/intro";

export default function FurniturePage() {
  return (
    <main className="min-h-screen">
      <FurnitureIntro />
      <FurnitureCategories />
    </main>
  );
}
