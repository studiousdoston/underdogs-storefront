import { useState } from "react";
import Button from "@mui/joy/Button";
import Typography from "@mui/joy/Typography";
import { AddressForm } from "@/components/AddressForm";
import { selectDefaultAddress } from "@/features/address/addressSlice";
import { useAddressActions } from "@/features/address/useAddressActions";
import { useAppDispatch } from "@/hooks";
import type { AddressFormValues, MemberAddress } from "@/lib/types/address";
import { MAX_ADDRESSES } from "@/lib/utils/address";
import { AddressRow } from "./AddressRow";
import styles from "./SavedAddresses.module.css";

type SavedAddressesProps = {
  addresses: MemberAddress[];
};

const NEW = "new"; // the form adds an address

// On phones the form can open below the visible part of the page
function scrollToForm(form: HTMLDivElement | null) {
  form?.scrollIntoView({ block: "nearest" });
}

// The list, with the add or edit form below it
export function SavedAddresses({ addresses }: SavedAddressesProps) {
  const dispatch = useAppDispatch();
  // After a change here, Checkout starts with the default address
  const { saveNew, saveChanges, remove, makeDefault } = useAddressActions(() =>
    dispatch(selectDefaultAddress()),
  );
  // NEW, the id of the edited address, or null when the form is closed
  const [formId, setFormId] = useState<string | null>(null);
  // Not found once the edited address is deleted, which closes the form
  const editing = addresses.find((a) => a._id === formId);
  const isFormOpen = formId === NEW || Boolean(editing);

  async function handleSubmit(values: AddressFormValues) {
    const error = await (editing
      ? saveChanges(editing, values)
      : saveNew(values));
    // Stays open if another address was opened while saving
    if (!error) setFormId((current) => (current === formId ? null : current));
    return error;
  }

  return (
    <>
      {addresses.length === 0 ? (
        <Typography level="body-md">No saved addresses yet.</Typography>
      ) : (
        <ul className={styles.list}>
          {addresses.map((address) => (
            <AddressRow
              key={address._id}
              address={address}
              onEdit={() => setFormId(address._id)}
              onDelete={remove}
              onMakeDefault={makeDefault}
            />
          ))}
        </ul>
      )}

      {isFormOpen && (
        <div key={formId} ref={scrollToForm}>
          <AddressForm
            title={editing ? "Edit address" : "Add an address"}
            address={editing}
            onSubmit={handleSubmit}
            onCancel={() => setFormId(null)}
          />
        </div>
      )}

      {!isFormOpen && addresses.length < MAX_ADDRESSES && (
        <Button
          variant="outlined"
          className={styles.add}
          onClick={() => setFormId(NEW)}
        >
          Add an address
        </Button>
      )}
    </>
  );
}
