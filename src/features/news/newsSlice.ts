import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import NewsService from "@/services/NewsService";
import type { Member } from "@/lib/types/member";
import type { News, NewsPage } from "@/lib/types/news";
import {
  addRunningRequest,
  isRunningRequest,
  removeRunningRequest,
  type RunningRequests,
} from "@/lib/utils/runningRequests";
import { isLoginOver } from "@/features/auth/memberSlice";

const newsService = new NewsService();

const MIN_PAUSE = 5_000; // between the last request and the next check

type NewsState = {
  news: News; // the last answer, kept after an error
  checkNumber: number; // goes up with each answered check (useNewsPage)
  runningRequests: RunningRequests; // emptied when a login ends
  lastRequestAt: number; // when the last request started, 0 = none yet
};

const initialState: NewsState = {
  news: { reviews: false, orders: false, messages: false },
  checkNumber: 0,
  runningRequests: {},
  lastRequestAt: 0,
};

// Typed locally: importing RootState here would be a circular import
type NewsThunkConfig = {
  state: { news: NewsState; member: { user: Member | null } };
  pendingMeta: { startedAt: number };
};

const withStartTime = { getPendingMeta: () => ({ startedAt: Date.now() }) };

//* ONE REQUEST AT A TIME
let runningCheck: AbortController | null = null;
let lastMark: Promise<unknown> = Promise.resolve();

function stopRunningCheck() {
  runningCheck?.abort();
  runningCheck = null;
}

function afterLastMark(send: () => Promise<News>): Promise<News> {
  const answer = lastMark.then(send);
  lastMark = answer.catch(() => undefined);
  return answer;
}

function mayCheck({ news, member }: NewsThunkConfig["state"]): boolean {
  if (!member.user || document.hidden) return false;
  if (Object.keys(news.runningRequests).length > 0) return false;
  return Date.now() - news.lastRequestAt >= MIN_PAUSE;
}

//* CHECK (silent; useNewsChecks decides when)
export const checkNews = createAsyncThunk<News, void, NewsThunkConfig>(
  "news/check",
  async () => {
    stopRunningCheck(); // one of an earlier login
    runningCheck = new AbortController();
    return await newsService.getNews(runningCheck.signal);
  },
  { condition: (_, { getState }) => mayCheck(getState()), ...withStartTime },
);

//* MARK SEEN (not in a hidden tab: nobody has seen the page yet)
export const markNewsSeen = createAsyncThunk<News, NewsPage, NewsThunkConfig>(
  "news/markSeen",
  async (page, { getState, requestId }) => {
    stopRunningCheck(); // its answer would be older than this one
    return await afterLastMark(() => {
      // Never sent for the next customer
      if (!getState().news.runningRequests[requestId])
        throw new Error("The login is over");
      return newsService.markSeen(page);
    });
  },
  { condition: () => !document.hidden, ...withStartTime },
);

//* SLICE
const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(checkNews.pending, (state, action) => {
        addRunningRequest(state, action);
        state.lastRequestAt = action.meta.startedAt;
      })
      .addCase(markNewsSeen.pending, (state, action) => {
        addRunningRequest(state, action);
        state.lastRequestAt = action.meta.startedAt;
      })
      // Late answers of an earlier login are not running anymore: ignored
      .addCase(checkNews.fulfilled, (state, action) => {
        if (!isRunningRequest(state, action)) return;
        removeRunningRequest(state, action);
        state.news = action.payload;
        state.checkNumber += 1;
      })
      .addCase(markNewsSeen.fulfilled, (state, action) => {
        if (!isRunningRequest(state, action)) return;
        removeRunningRequest(state, action);
        state.news = action.payload;
      })
      .addCase(checkNews.rejected, removeRunningRequest)
      .addCase(markNewsSeen.rejected, removeRunningRequest)
      // The next customer must not see these dots
      .addMatcher(isLoginOver, () => initialState);
  },
});

//* SELECTORS
// Is anything new on one of these pages; without them: on any page
export function selectHasNews(state: { news: NewsState }, pages?: NewsPage[]) {
  const { news } = state.news;
  if (!pages) return Object.values(news).some(Boolean);
  return pages.some((page) => news[page]);
}

export default newsSlice.reducer;
