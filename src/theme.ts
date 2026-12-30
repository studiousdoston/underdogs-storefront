import { extendTheme } from "@mui/joy/styles";

const BODY_FONT = "'Pretendard Variable', Pretendard, sans-serif";

// Bebas Neue has one weight and no Korean letters. With 700 the browser thickens
// the Latin letters, and Korean ones come from Pretendard in real bold
const TITLE = { fontWeight: 700, letterSpacing: "0.03em" };

// The only place where fonts are set (index.css passes the body font on to
// plain HTML):
// - display: the logo and page and section titles (levels h1 to h4)
// - body: everything else
export const theme = extendTheme({
  fontFamily: {
    body: BODY_FONT,
    display: `'Bebas Neue', ${BODY_FONT}`,
  },
  typography: {
    h1: TITLE,
    h2: TITLE,
    h3: TITLE,
    h4: TITLE,
    "title-lg": { fontWeight: 700 }, // box titles, e.g. "Your Cart"
    "title-md": { fontWeight: 600 }, // e.g. "Sort By:" and the total
    "title-sm": { fontWeight: 600 }, // e.g. names in the cart
  },
});
