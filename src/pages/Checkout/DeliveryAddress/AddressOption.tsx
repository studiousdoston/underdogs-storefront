import Radio from "@mui/joy/Radio";
import { AddressActions } from "@/components/AddressActions";
import { AddressText } from "@/components/AddressText";
import { useAddressActions } from "@/features/address/useAddressActions";
import type { MemberAddress } from "@/lib/types/address";
import styles from "./AddressOption.module.css";

type AddressOptionProps = {
  address: MemberAddress;
  onEdit: (address: MemberAddress) => void;
};

// One radio option with its Edit, Delete and Make default buttons
export function AddressOption({ address, onEdit }: AddressOptionProps) {
  const { remove, makeDefault } = useAddressActions();

  return (
    <div className={styles.option}>
      <Radio
        value={address._id}
        label={<AddressText address={address} />}
        sx={{ alignItems: "flex-start" }}
      />
      <div className={styles.actions}>
        <AddressActions
          address={address}
          onEdit={onEdit}
          onDelete={remove}
          onMakeDefault={makeDefault}
        />
      </div>
    </div>
  );
}
