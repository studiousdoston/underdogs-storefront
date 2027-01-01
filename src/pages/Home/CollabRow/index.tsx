import { Link } from "react-router-dom";
import { CollabCard } from "@/components/CollabCard";
import { CollabCardSkeleton } from "@/components/Loader/CollabCardSkeleton";
import { ProductSection } from "@/components/ProductSection";
import type { Collab } from "@/lib/types/collab";
import { COLLABS_ID } from "@/lib/utils/footerLinks";
import { useLoadedLists } from "../useLoadedLists";

type CollabRowProps = {
  load: () => Promise<Collab[]>;
};

// The collabs; without any the whole part is gone, like the word in the header
export function CollabRow({ load }: CollabRowProps) {
  const { list, status, retry } = useLoadedLists("all", load);
  if (status === "empty") return null;

  return (
    <ProductSection
      id={COLLABS_ID}
      title="Our Collabs"
      status={status}
      Skeleton={CollabCardSkeleton}
      onRetry={retry}
    >
      {list.map(({ _id, collabName, collabSlug, collabImage }) => (
        <Link key={_id} to={`/collabs/${collabSlug}`}>
          <CollabCard name={collabName} imageUrl={collabImage} />
        </Link>
      ))}
    </ProductSection>
  );
}
