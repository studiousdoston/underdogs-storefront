import type { TextPageData } from "@/lib/types/textPage";

// Change it together with what the store and the backend save
export const PRIVACY: TextPageData = {
  path: "/privacy",
  title: "Privacy",
  intro: "What we save about you, and why.",
  parts: [
    {
      heading: "Your account",
      text: "Your name, email and phone number, and a photo if you add one, so you can log in and we can reach you. We never see your password, only a scrambled form of it. We also save the products you like.",
    },
    {
      heading: "Your orders",
      text: "Your addresses and what you bought, so an order can reach you.",
    },
    {
      heading: "Reviews and messages",
      text: "What you write, the photos you add, and your height and weight if you share them. We remove the location from every photo. If you write to us without an account, we save your name and email, so we can answer.",
    },
    {
      heading: "Your browser",
      text: "One cookie keeps you logged in. Your cart, your size unit and your place in the shop are saved in your browser. No ads and no tracking.",
    },
    {
      heading: "Other companies",
      text: "Our fonts come from Google, and the Korean address search comes from Kakao. Both can see your IP address.",
    },
    {
      heading: "Deleting your data",
      text: 'You can delete your account in My Page, as soon as no order is being prepared. Your old orders and messages stay in our records. Your reviews stay too, as "Former customer" and without photos, height and weight.',
    },
  ],
};
