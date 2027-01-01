import { TextPage } from "@/components/TextPage";
import { TextPart } from "@/components/TextPage/TextPart";
import { SHIPPING, WHERE_WE_SHIP } from "@/lib/texts/shipping";
import { CountryList } from "./CountryList";
import { ShippingCosts } from "./ShippingCosts";

// Prices and countries load on their own; the texts are always there
export default function Shipping() {
  return (
    <TextPage page={SHIPPING}>
      <ShippingCosts />
      <TextPart heading={WHERE_WE_SHIP}>
        <CountryList />
      </TextPart>
    </TextPage>
  );
}
