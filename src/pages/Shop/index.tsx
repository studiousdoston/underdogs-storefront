import { Footer } from "@/components/Footer";
import { PageIntro } from "@/components/PageIntro";
import { ProductListing } from "@/components/ProductListing";
import { StoreHeader } from "@/components/StoreHeader";
import type { ShopPage } from "@/lib/utils/shopPages";

type ShopProps = {
  page: ShopPage;
};

// Clothes, men, women and accessories: the same page with other values
export default function Shop({ page }: ShopProps) {
  return (
    <>
      <StoreHeader />
      <PageIntro
        title={page.title}
        description={page.description}
        imageUrl={page.photo}
      />
      <ProductListing page={page} />
      <Footer />
    </>
  );
}
