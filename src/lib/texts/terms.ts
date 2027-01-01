import type { TextPageData } from "@/lib/types/textPage";

export const TERMS: TextPageData = {
  path: "/terms",
  title: "Terms",
  intro: "The rules of this shop, in short.",
  parts: [
    {
      heading: "This is a demo",
      text: "Underdogs is a portfolio project. No real money is taken and nothing is sent.",
    },
    {
      heading: "Your account",
      text: "One person, one account. Keep your password to yourself. We can block an account that is misused.",
    },
    {
      heading: "Reviews",
      text: "Only customers who received a product can review it. We can hide a review that insults people.",
    },
    {
      heading: "Names of others",
      text: "Collab names and characters belong to their owners.",
    },
  ],
};
