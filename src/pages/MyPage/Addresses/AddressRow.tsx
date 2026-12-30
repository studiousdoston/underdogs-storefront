import { AddressActions } from "@/components/AddressActions";
import { AddressText } from "@/components/AddressText";
import type { MemberAddress } from "@/lib/types/address";
import styles from "./AddressRow.module.css";

type AddressRowProps = {
  address: MemberAddress;
  onEdit: (address: MemberAddress) => void;
  onDelete: (addressId: string) => void;
  onMakeDefault: (addressId: string) => void;
};

// One saved address with its buttons; no radio, nothing is chosen on My Page
export function AddressRow({
  address,
  onEdit,
  onDelete,
  onMakeDefault,
}: AddressRowProps) {
  return (
    <li className={styles.row}>
      <AddressText address={address} />
      <div className={styles.actions}>
        <AddressActions
          address={address}
          onEdit={onEdit}
          onDelete={onDelete}
          onMakeDefault={onMakeDefault}
        />
      </div>
    </li>
  );
}
