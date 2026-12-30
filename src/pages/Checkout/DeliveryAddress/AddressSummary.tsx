import Button from "@mui/joy/Button";
import type { MemberAddress } from "@/lib/types/address";
import { AddressText } from "@/components/AddressText";
import styles from "./AddressSummary.module.css";

type AddressSummaryProps = {
  address: MemberAddress; // the one selected for this order
  onChange: () => void;
};

export function AddressSummary({ address, onChange }: AddressSummaryProps) {
  return (
    <div className={styles.summary}>
      <AddressText address={address} />
      <Button variant="outlined" onClick={onChange}>
        Change address
      </Button>
    </div>
  );
}
