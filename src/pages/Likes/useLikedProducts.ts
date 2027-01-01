import { useProductPage, type LoadProducts } from "@/lib/useProductPage";
import LikeService from "@/services/LikeService";

const likeService = new LikeService();
const loadLikedProducts: LoadProducts = (page, limit) =>
  likeService.getLikedProducts(page, limit);

// One page of liked products. A snapshot: unliking on the page keeps the card
// until the next load
export function useLikedProducts() {
  return useProductPage(loadLikedProducts);
}
