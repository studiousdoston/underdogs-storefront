// src/features/auth/memberSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import MemberService from "../../services/MemberService";
import type { LoginInput, Member, MemberInput } from "../../lib/types/member";
import { getApiErrorMessage } from "@/lib/utils/apiError";

const memberService = new MemberService();

type RejectMessage = { rejectValue: string };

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

//* LOGOUT
export const logout = createAsyncThunk("member/logout", async () => {
  await memberService.logout();
});

//* SLICE
const memberSlice = createSlice({
  name: "member",
  initialState: {
    user: null as Member | null,
    status: "idle" as "idle" | "loading" | "succeeded" | "failed",
  },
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
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export default memberSlice.reducer;
