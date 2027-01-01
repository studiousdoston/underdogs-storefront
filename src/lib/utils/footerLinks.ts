import type { ShopWord } from "@/features/menu/useShopWords";
import { OUR_STORY } from "@/lib/texts/ourStory";
import { PRIVACY } from "@/lib/texts/privacy";
import { RETURNS } from "@/lib/texts/returns";
import { SHIPPING } from "@/lib/texts/shipping";
import { SIZE_GUIDE } from "@/lib/texts/sizeGuide";
import { TERMS } from "@/lib/texts/terms";
import { CONTACT_URL } from "./contactUrl";

export type FooterLinkData = {
  name: string;
  url: string;
  isWaiting?: boolean; // keeps its place, but is not shown yet
};

export type FooterGroupData = { name: string; links: FooterLinkData[] };

export const COLLABS_ID = "collabs"; // the collabs on the home page

const COLLABS_LINK = { name: "Collabs", url: `/#${COLLABS_ID}` };

const toLink = ({ title, path }: { title: string; path: string }) => ({
  name: title,
  url: path,
});

const HELP: FooterGroupData = {
  name: "Help",
  links: [
    { name: "Contact us", url: CONTACT_URL },
    ...[SHIPPING, RETURNS, SIZE_GUIDE].map(toLink),
  ],
};

const ABOUT: FooterGroupData = {
  name: "About",
  links: [OUR_STORY, TERMS, PRIVACY].map(toLink),
};

// Every link of the footer. The shop has the same words as the header
export function getFooterGroups(
  words: ShopWord[],
  hasCollabs: boolean,
): FooterGroupData[] {
  const pages = words.map(({ page, isWaiting }) => ({
    name: page.name,
    url: page.path,
    isWaiting,
  }));
  const links = hasCollabs ? [...pages, COLLABS_LINK] : pages;
  return [{ name: "Shop", links }, HELP, ABOUT];
}
