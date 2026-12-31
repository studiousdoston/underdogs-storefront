import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import ReviewService from "@/services/ReviewService";
import type { MyReviews } from "@/lib/types/review";
import { getApiErrorMessage } from "@/lib/utils/apiError";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "@/lib/sweetAlert";
import { isLoginOver } from "@/features/auth/memberSlice";

const reviewService = new ReviewService();

type ReviewState = {
  mine: MyReviews | null; // kept while loading again; null after a failure
  status: "idle" | "loading" | "succeeded" | "failed"; // of the load
  loadRequestId: string | null; // only the latest load may set mine
  deletingId: string | null; // one delete at a time
};

const initialState: ReviewState = {
  mine: null,
  status: "idle",
  loadRequestId: null,
  deletingId: null,
};

// Typed locally: importing RootState here would be a circular import
type DeleteThunkConfig = {
  state: { review: ReviewState };
  rejectValue: string;
};

//* FETCH (reviews and the products that can be reviewed)
export const fetchMyReviews = createAsyncThunk("review/fetchMine", async () => {
  return await reviewService.getMyReviews();
});

//* DELETE (errors shown as a popup, like addressSlice). Then loads again,
// because the product can be reviewed once more
export const deleteReview = createAsyncThunk<void, string, DeleteThunkConfig>(
  "review/delete",
  async (reviewId, { dispatch, rejectWithValue }) => {
    try {
      await reviewService.deleteReview(reviewId);
    } catch (err) {
      void sweetErrorHandling(err);
      return rejectWithValue(getApiErrorMessage(err));
    }
    void sweetTopSmallSuccessAlert("Review deleted");
    void dispatch(fetchMyReviews());
  },
  { condition: (_, { getState }) => !getState().review.deletingId },
);

const reviewSlice = createSlice({
  name: "review",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyReviews.pending, (state, action) => {
        state.status = "loading";
        state.loadRequestId = action.meta.requestId;
      })
      // Ignored after logout or when a newer load started
      .addCase(fetchMyReviews.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.loadRequestId) return;
        state.mine = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchMyReviews.rejected, (state, action) => {
        if (action.meta.requestId !== state.loadRequestId) return;
        state.mine = null;
        state.status = "failed";
      })
      .addCase(deleteReview.pending, (state, action) => {
        state.deletingId = action.meta.arg;
      })
      .addCase(deleteReview.fulfilled, (state, action) => {
        state.deletingId = null;
        if (!state.mine) return;
        state.mine.reviews = state.mine.reviews.filter(
          (review) => review._id !== action.meta.arg,
        );
      })
      .addCase(deleteReview.rejected, (state) => {
        state.deletingId = null;
      })
      // The next customer must not see these reviews
      .addMatcher(isLoginOver, () => initialState);
  },
});

export default reviewSlice.reducer;
