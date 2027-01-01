import { Footer } from "@/components/Footer";
import ProductService from "@/services/ProductService";
import { BrandVideo } from "./BrandVideo";
import { CollabRow } from "./CollabRow";
import { HomeBanner } from "./HomeBanner";
import { ProductRow } from "./ProductRow";
import { ShopPhotos } from "./ShopPhotos";

const productService = new ProductService();

// Every row loads on its own, so an error in one leaves the others alone
export default function Home() {
  return (
    <>
      <HomeBanner />
      <ShopPhotos />
      <ProductRow
        title="Best Sellers"
        load={(person) => productService.getBestSellers(person)}
        sort="popular"
      />
      <BrandVideo />
      <ProductRow
        title="New Drops"
        load={(person) => productService.getNewDrops(person)}
        sort="newest"
      />
      <CollabRow load={() => productService.getCollabs()} />
      <Footer />
    </>
  );
}
