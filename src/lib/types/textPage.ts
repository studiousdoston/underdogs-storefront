export type TextLink = { name: string; url: string };

// Plain text, or pieces of it with links between them
export type PageText = string | (string | TextLink)[];

// A page with only texts. Its texts are in one file in lib/texts
export type TextPageData = {
  path: string;
  title: string; // also its name in the footer
  intro: string;
  parts: { heading: string; text: PageText }[];
  contactUrl?: string; // "Contact us" at the end
};
