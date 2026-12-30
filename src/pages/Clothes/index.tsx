import { Footer } from "../../components/Footer";
import { PageIntro } from "../../components/PageIntro";
import { ProductListing } from "../../components/ProductListing";
import { StoreHeader } from "../../components/StoreHeader";
import { ClothCategory } from "../../lib/enums/clothes.enum";

const intro = {
  title: "All Clothes",
  description:
    "Made for heavy training and everyday life. Soft, stretchy clothes that feel good in the gym and look good outside it.",
  imageUrl: "/clothes.webp",
};

const clothTypeOptions = Object.values(ClothCategory).map((type) => {
  const label = type.charAt(0) + type.slice(1).toLowerCase();
  return { label, value: type };
});

export default function Clothes() {
  return (
    <>
      <StoreHeader />
      <PageIntro
        title={intro.title}
        description={intro.description}
        imageUrl={intro.imageUrl}
      />
      <ProductListing typeOptions={clothTypeOptions} productType="cloth" />
      <Footer />
    </>
  );
}
