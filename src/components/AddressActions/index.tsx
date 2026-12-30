import Button from "@mui/joy/Button";
import type { MemberAddress } from "@/lib/types/address";
import styles from "./AddressActions.module.css";

type AddressActionsProps = {
  address: MemberAddress;
  onEdit: (address: MemberAddress) => void;
  onDelete: (addressId: string) => void;
  onMakeDefault: (addressId: string) => void;
};

// Edit, Delete and Make default buttons of one saved address
export function AddressActions({
  address,
  onEdit,
  onDelete,
  onMakeDefault,
}: AddressActionsProps) {
  return (
    <div className={styles.actions}>
      <Button size="sm" variant="plain" onClick={() => onEdit(address)}>
        Edit
      </Button>
      <Button
        size="sm"
        variant="plain"
        color="danger"
        onClick={() => onDelete(address._id)}
      >
        Delete
      </Button>
      {!address.isDefault && (
        <Button
          size="sm"
          variant="plain"
          onClick={() => onMakeDefault(address._id)}
        >
          Make default
        </Button>
      )}
    </div>
  );
}
