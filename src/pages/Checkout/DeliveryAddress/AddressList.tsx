import RadioGroup from "@mui/joy/RadioGroup";
import Button from "@mui/joy/Button";
import { useAppDispatch } from "@/hooks";
import { selectAddress } from "@/features/address/addressSlice";
import type { MemberAddress } from "@/lib/types/address";
import { MAX_ADDRESSES } from "@/lib/utils/address";
import { AddressOption } from "./AddressOption";
import styles from "./AddressList.module.css";

type AddressListProps = {
  addresses: MemberAddress[];
  selectedId: string | null;
  onEdit: (address: MemberAddress) => void;
  onAdd: () => void;
  onDone: () => void;
};

export function AddressList({
  addresses,
  selectedId,
  onEdit,
  onAdd,
  onDone,
}: AddressListProps) {
  const dispatch = useAppDispatch();

  return (
    <div>
      {/* Choosing selects the address for this order only, not as default */}
      <RadioGroup
        aria-label="Saved addresses"
        value={selectedId}
        onChange={(e) => dispatch(selectAddress(e.target.value))}
      >
        {addresses.map((address) => (
          <AddressOption key={address._id} address={address} onEdit={onEdit} />
        ))}
      </RadioGroup>

      <div className={styles.actions}>
        {addresses.length < MAX_ADDRESSES && (
          <Button variant="outlined" onClick={onAdd}>
            Add a new address
          </Button>
        )}
        <Button onClick={onDone}>Use selected address</Button>
      </div>
    </div>
  );
}
