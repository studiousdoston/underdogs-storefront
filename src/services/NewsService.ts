import axios, { isCancel } from "axios";
import type { News, NewsPage } from "@/lib/types/news";

const serverApi = import.meta.env.VITE_SERVER_API as string;

// A request without an answer must not block the next one
const CHECK_TIMEOUT = 10_000;
// Shorter: the list of the page waits for it
const MARK_TIMEOUT = 5_000;

class NewsService {
  private readonly path: string;

  constructor() {
    this.path = `${serverApi}/member/news`;
  }

  //! ------- getNews -------
  public async getNews(signal: AbortSignal): Promise<News> {
    try {
      const result = await axios.get(this.path, {
        signal,
        timeout: CHECK_TIMEOUT,
        withCredentials: true,
      });
      return result.data.data;
    } catch (err) {
      if (!isCancel(err)) console.log("ERROR, getNews:", err);
      throw err;
    }
  }

  //! ------- markSeen -------
  // Answers with the news that are left
  public async markSeen(page: NewsPage): Promise<News> {
    try {
      const url = `${this.path}/seen`;
      const result = await axios.post(
        url,
        { page },
        { timeout: MARK_TIMEOUT, withCredentials: true },
      );
      return result.data.data;
    } catch (err) {
      console.log("ERROR, markSeen:", err);
      throw err;
    }
  }
}

export default NewsService;
