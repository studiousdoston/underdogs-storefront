import { ListArea } from "@/components/ListArea";
import { LoadError } from "@/components/LoadError";
import { TextSkeleton } from "@/components/Loader/TextSkeleton";
import { TitledPage } from "@/components/TitledPage";
import { SIZE_GUIDE } from "@/lib/texts/sizeGuide";
import { useLoaded } from "@/lib/useLoaded";
import { useListPosition } from "@/lib/useListPosition";
import { useRetryFocus } from "@/lib/useRetryFocus";
import ProductService from "@/services/ProductService";
import { SizeGuides } from "./SizeGuides";

const productService = new ProductService();
const loadSizeGuides = () => productService.getSizeGuides();

// The size tables of all categories
export default function SizeGuide() {
  const { data, loading, retry } = useLoaded(loadSizeGuides);
  const { areaRef, handleRetry } = useRetryFocus(retry);
  const returnHeight = useListPosition(areaRef, loading);

  return (
    <TitledPage title={SIZE_GUIDE.title} intro={SIZE_GUIDE.intro}>
      <ListArea
        ref={areaRef}
        minHeight={loading ? returnHeight : undefined}
        label="Size tables"
        loading={loading}
      >
        {loading ? (
          <TextSkeleton lines={8} />
        ) : data ? (
          <SizeGuides guides={data} />
        ) : (
          <LoadError what="the size tables" onRetry={handleRetry} />
        )}
      </ListArea>
    </TitledPage>
  );
}
