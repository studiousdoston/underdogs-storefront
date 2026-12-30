import { createSlice, createAsyncThunk, isAnyOf } from "@reduxjs/toolkit";
import LikeService, { type LikeResult } from "@/services/LikeService";
import { getApiErrorMessage } from "@/lib/utils/apiError";
import { sweetErrorHandling } from "@/lib/sweetAlert";
import { isLoginOver } from "@/features/auth/memberSlice";

const likeService = new LikeService();

type IdSet = Record<string, true>;

// A like or unlike that is still running for one product
type PendingLike = {
  requestId: string;
  wasLiked: boolean; // the heart before the click, restored if the request fails
};

type LikeState = {
  likedIds: IdSet; // a map, so each heart can select only its own product
  pending: Record<string, PendingLike>;
  clickedSinceLoad: IdSet; // their state is newer than a running ids load
  loadRequestId: string | null; // only the latest ids load may set likedIds
  status: "idle" | "loading" | "succeeded" | "failed"; // of the ids load
};

const initialState: LikeState = {
  likedIds: {},
  pending: {},
  clickedSinceLoad: {},
  loadRequestId: null,
  status: "idle",
};

// Typed locally: importing RootState here would be a circular import
type LikeThunkConfig = {
  state: { like: LikeState };
  rejectValue: string;
};

//* FETCH LIKED IDS (once a member is known; see App.tsx)
export const fetchLikedIds = createAsyncThunk("like/fetchIds", async () => {
  return await likeService.getLikedIds();
});

// Popup with getApiErrorMessage's text, unless the member logged out meanwhile.
// Not awaited, so the heart is put back while the popup is still open
function reportLikeError(err: unknown, stillRunning: boolean): string {
  const message = getApiErrorMessage(err);
  if (stillRunning) void sweetErrorHandling(new Error(message));
  return message;
}

// One heart request at a time per product; other products are not blocked
const oneRequestPerProduct = {
  condition: (
    productId: string,
    { getState }: { getState: () => { like: LikeState } },
  ) => !getState().like.pending[productId],
};

//* LIKE
export const likeProduct = createAsyncThunk<
  LikeResult,
  string,
  LikeThunkConfig
>(
  "like/like",
  async (productId, { getState, requestId, rejectWithValue }) => {
    try {
      return await likeService.like(productId);
    } catch (err) {
      const running = isRunning(getState().like, productId, requestId);
      return rejectWithValue(reportLikeError(err, running));
    }
  },
  oneRequestPerProduct,
);

//* UNLIKE
export const unlikeProduct = createAsyncThunk<
  LikeResult,
  string,
  LikeThunkConfig
>(
  "like/unlike",
  async (productId, { getState, requestId, rejectWithValue }) => {
    try {
      return await likeService.unlike(productId);
    } catch (err) {
      const running = isRunning(getState().like, productId, requestId);
      return rejectWithValue(reportLikeError(err, running));
    }
  },
  oneRequestPerProduct,
);

//* STATE HELPERS
// False after logout (pending was cleared) or for an older request
function isRunning(state: LikeState, productId: string, requestId: string) {
  return state.pending[productId]?.requestId === requestId;
}

function setLiked(state: LikeState, productId: string, liked: boolean) {
  if (liked) state.likedIds[productId] = true;
  else delete state.likedIds[productId];
}

// Optimistic: the heart changes before the backend answers
function startRequest(
  state: LikeState,
  productId: string,
  requestId: string,
  liked: boolean,
) {
  state.pending[productId] = {
    requestId,
    wasLiked: Boolean(state.likedIds[productId]),
  };
  state.clickedSinceLoad[productId] = true;
  setLiked(state, productId, liked);
}

function finishRequest(state: LikeState, result: LikeResult) {
  setLiked(state, result.productId, result.liked);
  delete state.pending[result.productId];
}

// Puts back only this product's heart
function undoRequest(state: LikeState, productId: string) {
  setLiked(state, productId, state.pending[productId].wasLiked);
  delete state.pending[productId];
}

function idsWithRunningRequest(state: LikeState): IdSet {
  return Object.fromEntries(
    Object.keys(state.pending).map((id) => [id, true as const]),
  );
}

// Loaded ids, except products clicked since the load started keep their state
function mergeLoadedIds(state: LikeState, ids: string[]): IdSet {
  const merged: IdSet = Object.fromEntries(ids.map((id) => [id, true]));
  for (const id of Object.keys(state.clickedSinceLoad)) {
    if (state.likedIds[id]) merged[id] = true;
    else delete merged[id];
  }
  return merged;
}

const likeSlice = createSlice({
  name: "like",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLikedIds.pending, (state, action) => {
        state.status = "loading";
        state.loadRequestId = action.meta.requestId;
        // A like still running (e.g. sent right after login) is newer than this load
        state.clickedSinceLoad = idsWithRunningRequest(state);
      })
      // Ignored after logout or when a newer load started
      .addCase(fetchLikedIds.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.loadRequestId) return;
        state.likedIds = mergeLoadedIds(state, action.payload);
        state.status = "succeeded";
      })
      .addCase(fetchLikedIds.rejected, (state, action) => {
        if (action.meta.requestId !== state.loadRequestId) return;
        state.status = "failed";
      })
      .addCase(likeProduct.pending, (state, action) => {
        startRequest(state, action.meta.arg, action.meta.requestId, true);
      })
      .addCase(unlikeProduct.pending, (state, action) => {
        startRequest(state, action.meta.arg, action.meta.requestId, false);
      })
      // The next member must not see these likes; late answers are then ignored
      .addMatcher(isLoginOver, () => initialState)
      .addMatcher(
        isAnyOf(likeProduct.fulfilled, unlikeProduct.fulfilled),
        (state, action) => {
          const { arg, requestId } = action.meta;
          if (isRunning(state, arg, requestId))
            finishRequest(state, action.payload);
        },
      )
      .addMatcher(
        isAnyOf(likeProduct.rejected, unlikeProduct.rejected),
        (state, action) => {
          const { arg, requestId } = action.meta;
          if (isRunning(state, arg, requestId)) undoRequest(state, arg);
        },
      );
  },
});

//* SELECTORS (booleans, so a heart re-renders only when its own product changes)
export function selectIsLiked(state: { like: LikeState }, productId: string) {
  return Boolean(state.like.likedIds[productId]);
}

export function selectIsLikePending(
  state: { like: LikeState },
  productId: string,
) {
  return Boolean(state.like.pending[productId]);
}

export default likeSlice.reducer;
