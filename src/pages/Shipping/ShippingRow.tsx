import { TextSkeleton } from "@/components/Loader/TextSkeleton";

const NO_PRICE = "–";

type ShippingRowProps = {
  where: string;
  time: string;
  cost: string | null; // null: still loading or failed
  failed: boolean;
};

export function ShippingRow({ where, time, cost, failed }: ShippingRowProps) {
  return (
    <tr>
      <th scope="row">{where}</th>
      <td>{time}</td>
      <td>{cost ?? (failed ? NO_PRICE : <TextSkeleton />)}</td>
    </tr>
  );
}
