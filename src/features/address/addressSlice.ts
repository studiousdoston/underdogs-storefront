import {
  createSlice,
  createAsyncThunk,
  isAnyOf,
  isFulfilled,
  isPending,
  isRejected,
  type PayloadAction,
} from "@reduxjs/toolkit";
import AddressService from "@/services/AddressService";
import type {
  AddressChanges,
  MemberAddress,
  NewAddressInput,
} from "@/lib/types/address";
import { getApiErrorMessage } from "@/lib/utils/apiError";
import {
  findAddedAddressId,
  pickSelectedAddressId,
} from "@/lib/utils/address";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "@/lib/sweetAlert";
import {
  addRunningRequest,
  isRunningRequest,
  removeRunningRequest,
  type RunningRequests,
} from "@/lib/utils/runningRequests";
import { isLoginOver } from "@/features/auth/memberSlice";

const addressService = new AddressService();

type AddressList = MemberAddress[];
type RejectMessage = { rejectValue: string };

//* FETCH
export const fetchAddresses = createAsyncThunk("address/fetch", async () => {
  return await addressService.getAddresses();
});

//* ADD (rejects with the backend message, shown inside the form)
export const addAddress = createAsyncThunk<
  AddressList,
  NewAddressInput,
  RejectMessage
>("address/add", async (input, { rejectWithValue }) => {
  try {
    return await addressService.addAddress(input);
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

//* UPDATE (rejects with the backend message, shown inside the form)
export const updateAddress = createAsyncThunk<
  AddressList,
  { addressId: string; changes: AddressChanges },
  RejectMessage
>("address/update", async ({ addressId, changes }, { rejectWithValue }) => {
  try {
    return await addressService.updateAddress(addressId, changes);
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

//* MAKE DEFAULT (errors shown as a popup, like orderSlice)
export const setDefaultAddress = createAsyncThunk<
  AddressList,
  string,
  RejectMessage
>("address/setDefault", async (addressId, { rejectWithValue }) => {
  try {
    return await addressService.setDefaultAddress(addressId);
  } catch (err) {
    await sweetErrorHandling(err);
    return rejectWithValue(getApiErrorMessage(err));
  }
});

//* DELETE (errors shown as a popup, like orderSlice)
export const deleteAddress = createAsyncThunk<
  AddressList,
  string,
  RejectMessage
>("address/delete", async (addressId, { rejectWithValue }) => {
  try {
    const result = await addressService.deleteAddress(addressId);
    await sweetTopSmallSuccessAlert("Address deleted");
    return result;
  } catch (err) {
    await sweetErrorHandling(err);
    return rejectWithValue(getApiErrorMessage(err));
  }
});

// Every answer is the whole list, so all of them are ignored after logout
const ADDRESS_THUNKS = [
  fetchAddresses,
  addAddress,
  updateAddress,
  setDefaultAddress,
  deleteAddress,
] as const;

type AddressState = {
  addresses: AddressList;
  status: "idle" | "loading" | "succeeded" | "failed"; // of the list fetch
  selectedAddressId: string | null; // for this order only, not the default
  runningRequests: RunningRequests; // answers after logout are ignored
};

const initialState: AddressState = {
  addresses: [],
  status: "idle",
  selectedAddressId: null,
  runningRequests: {},
};

// New list from the backend; keeps the customer's choice while it still exists
function applyAddressList(state: AddressState, addresses: AddressList) {
  state.addresses = addresses;
  state.selectedAddressId = pickSelectedAddressId(
    addresses,
    state.selectedAddressId,
  );
}

const addressSlice = createSlice({
  name: "address",
  initialState,
  reducers: {
    selectAddress: (state, action: PayloadAction<string>) => {
      state.selectedAddressId = action.payload;
    },
    // Forgets the choice; My Page uses it after a change (Checkout never does)
    selectDefaultAddress: (state) => {
      state.selectedAddressId = pickSelectedAddressId(state.addresses, null);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAddresses.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchAddresses.fulfilled, (state, action) => {
        if (!isRunningRequest(state, action)) return;
        state.status = "succeeded";
        applyAddressList(state, action.payload);
      })
      .addCase(fetchAddresses.rejected, (state, action) => {
        if (!isRunningRequest(state, action)) return;
        state.status = "failed";
      })
      // Selects the address that was just added
      .addCase(addAddress.fulfilled, (state, action) => {
        if (!isRunningRequest(state, action)) return;
        const addedId = findAddedAddressId(state.addresses, action.payload);
        applyAddressList(state, action.payload);
        if (addedId) state.selectedAddressId = addedId;
      })
      .addCase(updateAddress.fulfilled, (state, action) => {
        if (!isRunningRequest(state, action)) return;
        applyAddressList(state, action.payload);
      })
      .addCase(setDefaultAddress.fulfilled, (state, action) => {
        if (!isRunningRequest(state, action)) return;
        applyAddressList(state, action.payload);
      })
      .addCase(deleteAddress.fulfilled, (state, action) => {
        if (!isRunningRequest(state, action)) return;
        applyAddressList(state, action.payload);
      })
      .addMatcher(isPending(...ADDRESS_THUNKS), addRunningRequest)
      // Runs after the cases above, which still need the request
      .addMatcher(
        isAnyOf(isFulfilled(...ADDRESS_THUNKS), isRejected(...ADDRESS_THUNKS)),
        removeRunningRequest,
      )
      // The next customer must not see these addresses
      .addMatcher(isLoginOver, () => initialState);
  },
});

export const { selectAddress, selectDefaultAddress } = addressSlice.actions;
export default addressSlice.reducer;
