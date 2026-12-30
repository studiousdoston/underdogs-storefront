import { memo } from "react";
import { Heart } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { useAuthModal } from "@/context/AuthModalContext";
import {
  likeProduct,
  selectIsLiked,
  selectIsLikePending,
  unlikeProduct,
} from "@/features/like/likeSlice";
import styles from "./LikeButton.module.css";

const LIKED_RED = "#d32f2f"; // same red as discounts
const STROKE_WIDTH = 1.25; // same in both states, so the heart keeps its size
const UNLIKED_GREY = "rgba(31, 31, 31, 0.65)";
// Light fill inside the dark outline, so the empty heart shows on dark photos
const UNLIKED_FILL = "rgba(255, 255, 255, 0.4)";

type LikeButtonProps = {
  productId: string;
  iconSize?: number; // 22 on cards, 26 on the product page; the button stays 40px
};

// memo + boolean selectors: re-renders only when this product's like changes
export const LikeButton = memo(function LikeButton({
  productId,
  iconSize = 22,
}: LikeButtonProps) {
  const dispatch = useAppDispatch();
  const { openToLike } = useAuthModal();
  const isLoggedIn = useAppSelector((state) => state.member.user !== null);
  // fetchMe on app load: until it ends we can't tell guests from members
  const isCheckingLogin = useAppSelector(
    (state) =>
      state.member.status === "idle" || state.member.status === "loading",
  );
  const liked = useAppSelector((state) => selectIsLiked(state, productId));
  const pending = useAppSelector((state) =>
    selectIsLikePending(state, productId),
  );

  // The heart's current state decides which request is sent
  // Guests log in first; the Auth page then sends the like
  function handleClick() {
    if (!isLoggedIn && isCheckingLogin) return;
    if (!isLoggedIn) return openToLike(productId);
    if (pending) return;
    dispatch(liked ? unlikeProduct(productId) : likeProduct(productId));
  }

  return (
    <button
      type="button"
      className={styles.button}
      aria-pressed={liked}
      aria-label={liked ? "Unlike" : "Like"}
      aria-busy={pending}
      onClick={handleClick}
    >
      <Heart
        size={iconSize}
        strokeWidth={STROKE_WIDTH}
        color={liked ? LIKED_RED : UNLIKED_GREY}
        fill={liked ? LIKED_RED : UNLIKED_FILL}
        className={styles.icon}
      />
    </button>
  );
});
