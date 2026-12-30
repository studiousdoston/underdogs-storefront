import Radio from "@mui/joy/Radio";
import Button from "@mui/joy/Button";
import { useAppDispatch } from "@/hooks";
import {
  deleteAddress,
  setDefaultAddress,
} from "@/features/address/addressSlice";
import type { MemberAddress } from "@/lib/types/address";
import { sweetConfirmDialog } from "@/lib/sweetAlert";
import { AddressText } from "@/components/AddressText";
import styles from "./AddressOption.module.css";

type AddressOptionProps = {
  address: MemberAddress;
  onEdit: (address: MemberAddress) => void;
};

// One radio option with its Edit, Delete and Make default buttons
export function AddressOption({ address, onEdit }: AddressOptionProps) {
  const dispatch = useAppDispatch();

  async function handleDelete() {
    const confirmed = await sweetConfirmDialog(
      "Delete this address?",
      "It will be removed from your saved addresses.",
      "Yes, delete it",
    );
    if (confirmed) dispatch(deleteAddress(address._id));
  }

  return (
    <div className={styles.option}>
      <Radio
        value={address._id}
        label={<AddressText address={address} />}
        sx={{ alignItems: "flex-start" }}
      />
      <div className={styles.actions}>
        <Button size="sm" variant="plain" onClick={() => onEdit(address)}>
          Edit
        </Button>
        <Button size="sm" variant="plain" color="danger" onClick={handleDelete}>
          Delete
        </Button>
        {!address.isDefault && (
          <Button
            size="sm"
            variant="plain"
            onClick={() => dispatch(setDefaultAddress(address._id))}
          >
            Make default
          </Button>
        )}
      </div>
    </div>
  );
}
