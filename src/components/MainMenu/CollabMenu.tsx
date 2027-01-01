import { useState } from "react";
import { OptionalPhoto } from "@/components/OptionalPhoto";
import type { MenuCollab } from "@/lib/types/menu";
import { resolveImageUrl } from "@/lib/types/product";
import { getCollabLink } from "@/lib/utils/shopMenu";
import { MenuLinks } from "./MenuLinks";
import styles from "./MenuPanel.module.css";

type CollabMenuProps = {
  collabs: MenuCollab[]; // the newest first, at least one
};

// The names of the collabs and the photo of the one pointed at
export function CollabMenu({ collabs }: CollabMenuProps) {
  const [shownIndex, setShownIndex] = useState(0);
  const { photo } = collabs[shownIndex] ?? collabs[0];

  return (
    <>
      <MenuLinks
        label="Collabs"
        links={collabs.map(getCollabLink)}
        onPointAt={setShownIndex}
      />
      {/* Keeps its size without a photo, so the menu doesn't jump */}
      <div className={styles.collabPhoto}>
        {photo && (
          <OptionalPhoto src={resolveImageUrl(photo)} className={styles.photo} />
        )}
      </div>
    </>
  );
}
