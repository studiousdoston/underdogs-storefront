import { FilterButtons } from "@/components/FilterButtons";
import { ProductCardLink } from "@/components/ProductCardLink";
import { ProductSection } from "@/components/ProductSection";
import type { Person, ProductSort } from "@/lib/types/catalog";
import type { Product } from "@/lib/types/product";
import { toCardProduct } from "@/lib/utils/normalizeProducts";
import type { PersonChoice } from "@/lib/utils/personOptions";
import { getShopUrl } from "@/lib/utils/shopFilters";
import { SHOP_PAGES } from "@/lib/utils/shopPages";
import { useLoadedLists } from "../useLoadedLists";
import { usePersonOptions } from "./usePersonOptions";

type ProductRowProps = {
  title: string;
  load: (person?: Person) => Promise<Product[]>;
  sort: ProductSort; // how "See all" sorts the page
};

// Best Sellers or New Drops: a row of products for everyone, men or women
export function ProductRow({ title, load, sort }: ProductRowProps) {
  const options = usePersonOptions();
  const { choice, choose, list, status, retry } = useLoadedLists<
    PersonChoice,
    Product
  >("all", (next) => load(next === "all" ? undefined : next));

  const name = title.toLowerCase();
  const page = SHOP_PAGES[choice === "all" ? "clothes" : choice];

  return (
    <ProductSection
      title={title}
      status={status}
      emptyText={`No ${name} yet.`}
      onRetry={retry}
      choice={choice}
      choices={(beforeChange) => (
        <FilterButtons
          variant="words"
          label={`${title} for`}
          options={options}
          value={choice}
          onChange={(next) => {
            beforeChange();
            choose(next);
          }}
        />
      )}
      seeAll={{
        url: getShopUrl(page, { sort }),
        label: `See all ${name}, ${page.name}`,
      }}
    >
      {list.map((product) => (
        <ProductCardLink key={product._id} product={toCardProduct(product)} />
      ))}
    </ProductSection>
  );
}
