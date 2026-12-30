import { useAppDispatch } from "@/hooks";
import { Messages } from "@/lib/config";
import { sweetConfirmDialog } from "@/lib/sweetAlert";
import type { AddressFormValues, MemberAddress } from "@/lib/types/address";
import { getAddressChanges, toNewAddressInput } from "@/lib/utils/address";
import {
  addAddress,
  deleteAddress,
  setDefaultAddress,
  updateAddress,
} from "./addressSlice";

// What a customer can do with saved addresses (Checkout and My Page).
// onChanged runs after each successful change, also if the page was left
export function useAddressActions(onChanged?: () => void) {
  const dispatch = useAppDispatch();

  //* Save handlers return the error to show in the form, or null on success
  async function saveNew(values: AddressFormValues): Promise<string | null> {
    const result = await dispatch(addAddress(toNewAddressInput(values)));
    if (addAddress.rejected.match(result)) {
      return result.payload ?? Messages.error1;
    }
    onChanged?.();
    return null;
  }

  async function saveChanges(
    saved: MemberAddress,
    values: AddressFormValues,
  ): Promise<string | null> {
    const changes = getAddressChanges(saved, values);
    if (Object.keys(changes).length === 0) return null;

    const result = await dispatch(
      updateAddress({ addressId: saved._id, changes }),
    );
    if (updateAddress.rejected.match(result)) {
      return result.payload ?? Messages.error1;
    }
    onChanged?.();
    return null;
  }

  //* Errors of these two are popups (see addressSlice)
  async function remove(addressId: string) {
    const confirmed = await sweetConfirmDialog(
      "Delete this address?",
      "It will be removed from your saved addresses.",
      "Yes, delete it",
    );
    if (!confirmed) return;

    const result = await dispatch(deleteAddress(addressId));
    if (deleteAddress.fulfilled.match(result)) onChanged?.();
  }

  async function makeDefault(addressId: string) {
    const result = await dispatch(setDefaultAddress(addressId));
    if (setDefaultAddress.fulfilled.match(result)) onChanged?.();
  }

  return { saveNew, saveChanges, remove, makeDefault };
}
