import InventorySection from "./components/InventorySection";
import ProductGrid from "./components/ProductGrid";
import ShopFilter from "./components/ShopFilter";
import ShopHero from "./components/ShopHero";

function Shop() {
  return (
    <>
    <ShopHero/>
    <ShopFilter/>
    <InventorySection/>
    <ProductGrid/>
    </>
  );
}

export default Shop;