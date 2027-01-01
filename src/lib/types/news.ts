// The pages that can have news: a reply to a review, an order the store
// changed, an answer to a message
export type NewsPage = "reviews" | "orders" | "messages";

// GET /member/news and POST /member/news/seen; true = something new
export type News = Record<NewsPage, boolean>;
