// src/features/auth/memberSlice.ts
import {
  createAction,
  createAsyncThunk,
  createSlice,
  isAnyOf,
} from "@reduxjs/toolkit";
import MemberService from "../../services/MemberService";
import type {
  LoginInput,
  Member,
  MemberInput,
  ProfileChanges,
} from "../../lib/types/member";
import { getApiErrorMessage, isUnauthorizedError } from "@/lib/utils/apiError";

const memberService = new MemberService();

type RejectMessage = { rejectValue: string };

export type MemberUpdateKind = "profile" | "uploadPhoto" | "deletePhoto";

type MemberState = {
  user: Member | null;
  status: "idle" | "loading" | "succeeded" | "failed"; // of the login check
  // The running My Page change; logout clears it, so a late answer is ignored
  update: { requestId: string; kind: MemberUpdateKind } | null;
  // Goes up when a login ends, so late answers of an earlier login are
  // recognised (lib/sessionGuard.ts)
  loginNumber: number;
};

const initialState: MemberState = {
  user: null,
  status: "idle",
  update: null,
  loginNumber: 0,
};

// Typed locally: importing RootState here would be a circular import
type UpdateThunkConfig = {
  state: { member: MemberState };
  rejectValue: string;
};

// Each answer is the whole member, so parallel changes could bring back an old
// name or photo
const oneUpdateAtATime = {
  condition: (
    _arg: unknown,
    { getState }: { getState: () => { member: MemberState } },
  ) => !getState().member.update,
};

//* SIGN UP (rejects with the backend message, shown by the Auth page)
export const signup = createAsyncThunk<Member, MemberInput, RejectMessage>(
  "member/signup",
  async (input, { rejectWithValue }) => {
    try {
      return await memberService.signup(input);
    } catch (err) {
      return rejectWithValue(getApiErrorMessage(err));
    }
  },
);

//* LOGIN (rejects with the backend message, shown by the Auth page)
export const login = createAsyncThunk<Member, LoginInput, RejectMessage>(
  "member/login",
  async (input, { rejectWithValue }) => {
    try {
      return await memberService.login(input);
    } catch (err) {
      return rejectWithValue(getApiErrorMessage(err));
    }
  },
);

//* CHECK AUTH
export const fetchMe = createAsyncThunk("member/fetchMe", async () => {
  return await memberService.getMe();
});

//* LOGOUT (a 401 means the login was already over, so it counts as logged out)
export const logout = createAsyncThunk("member/logout", async () => {
  try {
    await memberService.logout();
  } catch (err) {
    if (!isUnauthorizedError(err)) throw err;
  }
});

//* ACCOUNT DELETED (after the backend deleted it; carries no password)
export const accountDeleted = createAction("member/accountDeleted");

//* SESSION EXPIRED (the backend ended the login; see lib/sessionGuard.ts)
export const sessionExpired = createAction("member/sessionExpired");

// The customer chose to leave: also the cart is emptied. After sessionExpired
// it stays, so they can log in again and continue
export const isCustomerLeaving = isAnyOf(logout.fulfilled, accountDeleted);

// Every way a login ends: the slices clear this customer's data
export const isLoginOver = isAnyOf(isCustomerLeaving, sessionExpired);

// The three My Page changes reject with the message to show on the page
//* UPDATE PROFILE
export const updateProfile = createAsyncThunk<Member, ProfileChanges, UpdateThunkConfig>(
  "member/updateProfile",
  async (changes, { rejectWithValue }) => {
    try {
      return await memberService.updateProfile(changes);
    } catch (err) {
      return rejectWithValue(getApiErrorMessage(err));
    }
  },
  oneUpdateAtATime,
);

//* UPLOAD PHOTO
export const uploadPhoto = createAsyncThunk<Member, File, UpdateThunkConfig>(
  "member/uploadPhoto",
  async (photo, { rejectWithValue }) => {
    try {
      return await memberService.uploadPhoto(photo);
    } catch (err) {
      return rejectWithValue(getApiErrorMessage(err));
    }
  },
  oneUpdateAtATime,
);

//* DELETE PHOTO
export const deletePhoto = createAsyncThunk<Member, void, UpdateThunkConfig>(
  "member/deletePhoto",
  async (_, { rejectWithValue }) => {
    try {
      return await memberService.deletePhoto();
    } catch (err) {
      return rejectWithValue(getApiErrorMessage(err));
    }
  },
  oneUpdateAtATime,
);

//* STATE HELPERS
function startUpdate(
  state: MemberState,
  requestId: string,
  kind: MemberUpdateKind,
) {
  state.update = { requestId, kind };
}

// False after logout (update was cleared)
function isRunning(state: MemberState, requestId: string): boolean {
  return state.update?.requestId === requestId;
}

//* SLICE
const memberSlice = createSlice({
  name: "member",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      // status tracks the login check, so pages can wait for it
      .addCase(fetchMe.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchMe.rejected, (state) => {
        state.user = null;
        state.status = "failed";
      })
      .addCase(updateProfile.pending, (state, action) => {
        startUpdate(state, action.meta.requestId, "profile");
      })
      .addCase(uploadPhoto.pending, (state, action) => {
        startUpdate(state, action.meta.requestId, "uploadPhoto");
      })
      .addCase(deletePhoto.pending, (state, action) => {
        startUpdate(state, action.meta.requestId, "deletePhoto");
      })
      // status stays: the login check is done, so pages show the login prompt
      .addMatcher(isLoginOver, (state) => {
        state.user = null;
        state.update = null;
        state.loginNumber += 1;
      })
      .addMatcher(
        isAnyOf(
          updateProfile.fulfilled,
          uploadPhoto.fulfilled,
          deletePhoto.fulfilled,
        ),
        (state, action) => {
          if (!isRunning(state, action.meta.requestId)) return;
          state.user = action.payload;
          state.update = null;
        },
      )
      .addMatcher(
        isAnyOf(
          updateProfile.rejected,
          uploadPhoto.rejected,
          deletePhoto.rejected,
        ),
        (state, action) => {
          if (isRunning(state, action.meta.requestId)) state.update = null;
        },
      );
  },
});

//* SELECTORS
// Which My Page change is running, or null
export function selectMemberUpdateKind(state: { member: MemberState }) {
  return state.member.update?.kind ?? null;
}

export default memberSlice.reducer;
