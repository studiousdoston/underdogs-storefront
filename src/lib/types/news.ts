// The pages that can have news: a reply to a review, an order the store changed
export type NewsPage = "reviews" | "orders";

// GET /member/news and POST /member/news/seen; true = something new
export type News = Record<NewsPage, boolean>;
