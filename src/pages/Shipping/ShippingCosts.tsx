import { ListArea } from "@/components/ListArea";
import { LoadError } from "@/components/LoadError";
import { useRetryFocus } from "@/lib/useRetryFocus";
import { ShippingTable } from "./ShippingTable";
import { useShipping } from "./useShipping";
import styles from "./Shipping.module.css";

// After an error the places and times stay, without prices
export function ShippingCosts() {
  const { shipping, failed, retry } = useShipping();
  const { areaRef, handleRetry } = useRetryFocus(retry);

  return (
    <ListArea
      ref={areaRef}
      label="Shipping costs"
      loading={!shipping && !failed}
      className={styles.costs}
    >
      <ShippingTable shipping={shipping} failed={failed} />
      {failed && <LoadError what="the prices" onRetry={handleRetry} />}
    </ListArea>
  );
}
