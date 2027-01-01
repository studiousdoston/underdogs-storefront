import { ReviewLink } from "@/components/ReviewLink";
import type { ProductToReview } from "@/lib/types/review";
import { getNewReviewUrl } from "@/lib/utils/reviewUrl";
import { BoughtOn } from "./BoughtOn";
import { ReviewedProductInfo } from "./ReviewedProductInfo";
import styles from "../MyPageList.module.css";

type ToReviewRowProps = {
  item: ProductToReview;
};

export function ToReviewRow({ item }: ToReviewRowProps) {
  return (
    <li className={styles.row}>
      <ReviewedProductInfo
        product={item.product}
        color={item.itemColor}
        size={item.itemSize}
        note={<BoughtOn order={item.order} />}
      >
        <ReviewLink
          text="Write a review"
          to={getNewReviewUrl(item.orderItemId)}
          productName={item.product.name}
        />
      </ReviewedProductInfo>
    </li>
  );
}
