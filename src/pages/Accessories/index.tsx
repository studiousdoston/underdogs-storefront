import { Footer } from "../../components/Footer";
import { PageIntro } from "../../components/PageIntro";
import { ProductListing } from "../../components/ProductListing";
import { StoreHeader } from "../../components/StoreHeader";
import { AccessoryCategory } from "../../lib/enums/accessories.enum";

const intro = {
  title: "All Accessories",
  description:
    "Everything around your training. Bags, socks, bottles and shakers that are easy to pack and made to last.",
  imageUrl: `/accessory.webp`,
};

const accessoryTypeOptions = Object.values(AccessoryCategory).map((type) => {
  const label = type.charAt(0) + type.slice(1).toLowerCase();

  return { label, value: type };
});

export default function Accessories() {
  return (
    <>
      <StoreHeader />
      <PageIntro
        title={intro.title}
        description={intro.description}
        imageUrl={intro.imageUrl}
      />
      <ProductListing
        typeOptions={accessoryTypeOptions}
        productType="accessory"
      />
      <Footer />
    </>
  );
}
