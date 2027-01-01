import type { TextPageData } from "@/lib/types/textPage";
import { CONTACT_URL } from "@/lib/utils/contactUrl";

export const SHIPPING: TextPageData = {
  path: "/shipping",
  title: "Shipping",
  intro: "How long it takes and what it costs.",
  parts: [
    {
      heading: "When the time starts",
      text: "On the day you pay. You can see every order in My orders.",
    },
    {
      heading: "Taxes in other countries",
      text: "Your country may ask for import tax. It is not part of our price.",
    },
  ],
  contactUrl: CONTACT_URL,
};

// Prices and countries come from the backend, never from here
export const SHIPPING_TIMES = {
  korea: "2 to 4 days",
  abroad: "7 to 14 days",
};
export const OTHER_COUNTRIES = "Other countries";
export const WHERE_WE_SHIP = "Where we ship";
