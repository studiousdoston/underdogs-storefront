# CLAUDE.md

## Project
UNDERDOGS storefront: a customer-facing shop for gym clothes and accessories (browse, search, product detail, collabs, cart, checkout with delivery address, orders, own reviews, login/signup).
Stack: React 19 + TypeScript (~6.0) + Vite 8, Redux Toolkit + react-redux, React Router 7 (data router: `createBrowserRouter`, needed for `useBlocker`), MUI Joy UI (`@mui/joy`, theme in `src/theme.ts`, see Fonts), axios, sweetalert2, lucide-react icons, oxlint. `@mui/material` is installed only for `CssBaseline` in `main.tsx`.
Backend is a separate API (not in this repo); auth is cookie-based (`withCredentials: true` on every axios call).

## Working rules
- Before changing code, first show a short plan and wait for the user's ok.
- Shared logic instead of copies: reuse what exists, or move it to one shared place.
- Every deleting or removing action asks first (`sweetConfirmDialog`, or its own confirm step like `DeleteAccount`). Exceptions: removing an item from the cart, and unliking (a switch).

## Folder structure (`src/`)
- `main.tsx` – Redux `Provider` → Joy `CssVarsProvider` → `CssBaseline` → `App`.
- `App.tsx` – context providers, the router (unknown addresses stay empty; `components/AppLayout` is around every page: `<Outlet />` + global `AuthModal`/`SearchModal`/`CartDrawer`, `useNewsChecks()`, `useOpenedPage()`, and `fetchMenu()` once) with the routes (`/`, `/auth`, the shop pages from `SHOP_PAGES`, `/product/:id`, `/orders`, `/orders/:id`, `/reviews/new/:orderItemId`, `/reviews/:id/edit`, `/collabs/:collabSlug`, `/checkout`, `/likes`, `/contact`, `/shipping`, `/size-guide`, the text pages `/returns`, `/our-story`, `/terms`, `/privacy`, `/my-page` with child routes); dispatches `fetchMe()` on mount, and `fetchLikedIds()` (plus `dropOfOthers` of the review and the contact draft) whenever `member.user._id` becomes a member.
- `store.ts` – store with slices `member`, `product`, `cart`, `order`, `address`, `like`, `review`, `news`, `menu`; exports `RootState`, `AppDispatch`.
- `hooks.ts` – typed `useAppDispatch` / `useAppSelector` (use these, not raw react-redux hooks).
- `features/<domain>/<name>Slice.ts` – RTK slices + `createAsyncThunk` thunks (auth/member, cart, order, product, address, like, review, news, menu). `features/contact/` has no slice: the draft, sending and loading the orders to choose from.
- `services/` – one class per domain (`MemberService`, `ProductService`, `OrderService`, `CartService`, `AddressService`, `SettingService`, `LikeService`, `ReviewService`, `NewsService`, `MessageService`) wrapping axios calls.
- `context/` – UI-only open/close state for the three global modals.
- `lib/` – `config.ts` (`Messages`), `sweetAlert.ts` (alert helpers), `enums/`, `types/` (backend shapes + `Product = Cloth | Accessory` helpers in `types/product.ts`), `utils/` (normalizers to the card `Product` shape, `price`, `size` (`formatSize`: "One size" / "Size L" text for every size customers see), `color` (`PRODUCT_COLORS`: the only list with the name and CSS color of each `ProductColor`, same values as the backend's admin pages; `getColorName`; `parseColor`; `formatColorAndSize`: "Black, M"), `productUrl` (`getProductUrl(id, color?)`: the only place that builds `/product/<id>?color=black`), `cartItems` (`isSameItem`, `createCartItem`, `addMissingColor`, `mergeSameItems`), `cartTotals`/`orderTotals`, `address`, `country` (`DEFAULT_COUNTRY`, `isKorea`, `getCountryName` with `Intl.DisplayNames`), `shipping` (`getShippingFee`, the only fee rule, same as the backend's; Korea is free from `freeShippingFrom`, abroad always `shippingFeeAbroad`; `formatShippingFee`; `formatKoreanShipping`: "$4.00, free from $70.00" or "Free"; free shipping note helpers), `checkout`, `apiError`, `date` (`formatDate`: "30 December 2026"), `photoFile` (`validatePhoto` with the rule `MEMBER_PHOTO` or `REVIEW_PHOTO` (also AVIF), 5 MB), `reviewForm`, `reviewRating`, `reviewUrl`, `myReviews`, `productReviews` (`formatAverage`, `formatReviewCount`, `formatBodySize`); see "Reviews"; `scrollToAndFocus`: scrolls to an element with `tabIndex={-1}` and moves the focus there).
- `lib/kakaoPostcode.ts` – Kakao's Korean address search: `loadKakaoPostcode()` (script loaded on first use, once; retried after an error or 10 s timeout) and `embedKakaoPostcode()`. Use `t1.kakaocdn.net` and `kakao.Postcode`, never the old `daum` names. Never hide the Kakao logo.
- `lib/sessionGuard.ts` – `startSessionGuard()` (called in `main.tsx`): axios interceptors that log the customer out when the backend answers 401 (see "End of a login").
- `lib/unsavedChanges.ts` – `useUnsavedChanges(hasChanges, onLeave)`: asks before another page opens (links, Back); closing or reloading the tab shows the browser's question. It only works on the form's own page, so a quick Back after leaving isn't stopped. `staysAtLogin` (contact form): no question when logging in or out, because the draft keeps the text. `AuthModal` asks before logging out (`hasUnsavedChanges`, `confirmLeaving`) and closes the menu first with `flushSync`, else the page stays hidden from screen readers.
- `lib/usePageParam.ts` – the page of a list in the URL (`?page=2`, none for page 1; other parameters stay; wrong values = page 1): `usePageParam()` and `useLastPageLimit(page, setPage, lastPage)` (a page past the end is replaced with the last one; `null` = not known yet). Used by My likes, My orders and My reviews.
- `lib/useKeptHeight.ts` – a list keeps its height while its next page loads, so the page doesn't jump (used through `useListArea`).
- `lib/useListPage.ts` – one page of any list from a `load(page, limit)` function: page in the URL, only the answer of the latest request, last page limit, total, retry. `load` must be the same function until the list itself changes. With `loadNumber` (from `useNewsPage`) it also waits and loads again quietly; `onAnswer(failed)` tells if the last load failed. Used by My messages and by `lib/useProductPage.ts` (products, 8 per page: shop pages, My likes).
- `lib/useFormSending.ts` – sends a form once at a time: `sending`, `error`, `send(request, toError?)`; the end of a login shows no error in the form. `lib/utils/formDraft.ts` – `createFormDraft()`: typed values in memory only, with an owner: a guest's draft also belongs to the customer who logs in next, a customer's draft is never given to another customer. Both used by the review and the contact form.
- `lib/useListPosition.ts` + `lib/utils/listPosition.ts` – Back and a refresh return to the same place of a list; see "Shop pages". Also used by Size guide and Shipping, whose content is shorter while it loads.
- `lib/useOpenedPage.ts` – the only place that decides where an opened page starts: another path = at the top, a `#part` = at the element with this id (`/#collabs`). A change after the "?" scrolls nothing; Back and refresh keep their place. A link with the router state `TO_TOP` (all footer links) also goes to the top of the page that is already open.
- `lib/useLoaded.ts` – loads something once with `retry()` (`load` must stay the same function). Used by `lib/useCountries.ts` and the Size guide page. `lib/useRetryFocus.ts` – after "Try again" the focus goes to the `ListArea` around it.
- `lib/texts/` – the texts of the info pages, one file per page; see "Footer and info pages".
- `components/<Name>/index.tsx` + `<Name>.module.css` – shared UI; `components/Modals/` holds the drawers, `CartItem` and `CartSummary`.
- `components/ProductCardLink` – the one way to show a product card: `<Link>` around `ProductCard` plus a `LikeButton` beside it, placed over the photo's top right (a button may not sit inside an `<a>`). Used by `ProductGrid`, Home and ProductDetail; takes the card shape (`toCardProduct()` in `lib/utils/normalizeProducts.ts` builds it from a backend product). Skeletons and collab cards have no heart. `ProductCard` shows `ColorDots` under the photo from 2 colors up ("Colors: Black, White" for screen readers), else an empty row of the same height, so the names line up. `CardRating` does the same with the stars: "★★★★★ (12)", an empty row without reviews.
- `components/ProductLink` – link around the photo or the name of an order or cart item, with its color (underlined on hover). Used by `OrderItemRow`, `OrderPhotos`, `OrderTitle` and `CartItem`.
- `components/MessageWithLink` – a message with a button link under it (`ProductUnavailable`); use it for new empty or "not found" states. `components/LoadError` – "Could not load {what}..." + "Try again" (Addresses, My likes, My orders, reviews).
- `components/Loader` – skeletons: `ProductCardSkeleton`, `CollabCardSkeleton`, `TextSkeleton` (lines of text).
- `components/SizeGuideTable` – the one size table (with its row), for the window on the product page and the Size guide page.
- `components/PhotoPicker` – button with a hidden file input (profile photo, review photos).
- `components/Stars` – only shows a rating, also an average like 4.3; choosing is `StarPicker` on the review page.
- `components/ReviewBody` – text (with line breaks) and small photos of a written review; with `onOpenPhoto` the photos are buttons. `components/StoreReply` – the store's reply, also to a message. Both used by My Page and the product page.
- `components/ReviewLink` – button link "Write a review" / "Change my review"; the product name is in its label for screen readers.
- `components/ColorDot` – the round picture of a color (hidden from screen readers; the parent gives the name). Used by `ColorDots` and `ColorSelector`.
- `components/ColorSelector` ("Color: Black" + round buttons) and `components/SizeSelector` (real buttons, sold out = disabled; `LowStockNote` "Only 3 left" at 5 or fewer; `action` = what stands on the right of the "Size:" line, whose height is fixed) – used on the product page.
- `components/LikeButton` – heart `<button>` (`aria-pressed`, "Like"/"Unlike", 40px). `memo` + boolean selectors, so it re-renders only for its own product. Guests: `openToLike(productId)`; clicks during the app-load login check are ignored. Also next to Add to Cart on ProductDetail.
- `components/NewsDot` – the label (or `icon`) of a button or link with the red dot for its `pages`, without them for any news; see "News". `components/AccountButton` – the person icon of the header ("My account"), opens the account menu.
- `components/Pagination` – ‹ 1 … 4 5 6 … ›, real buttons with aria-labels; hidden with one page. Used by the product reviews (page in local state), `ProductListing`, My likes, My orders and My reviews (page in the URL). Helpers `getPageNumbers`, `parsePageParam`, `getLastPage`, `getPageItems` (a page of an already loaded list) in `lib/utils/pagination.ts`.
- `components/ListArea` + `useListArea` – around one page of a list with page numbers: keeps its height while loading, a new page scrolls and moves the focus to it, "Try again" moves the focus. Used by `ProductListing`, My orders and the product reviews.
- `components/FilterButtons` – one button per choice, the chosen one solid (My orders, Accessories); `variant="words"`: quiet words, a line under the chosen one (Home). The choices All, Men, Women: `PERSON_OPTIONS` (without All: `PEOPLE_OPTIONS`) in `lib/utils/personOptions.ts`; cm and inches: `UNIT_OPTIONS` in `lib/utils/sizeGuide.ts`.
- `components/ProductSection` – a title and one row of cards to scroll sideways (Home, "You may also like"), with `status` for skeletons, `LoadError` (`what` = the title in small letters) and the empty text, optional choices and "See all". The row never gets lower. `ProductCardSkeleton` and `CollabCardSkeleton` are as high as their cards; change both together.
- `components/StoreHeader` – the one header of every page, always at the very top of it. `isSeeThrough` = its look over the photo of the home page (only `pages/Home/HomeBanner` uses it): no background, white while a menu is open.
- `components/MainMenu` – the words Men, Women, Accessories and Collabs of the header with their menus; see "Header menu".
- `components/OptionalPhoto` – a photo that is removed with its space if it can't be loaded (`PageIntro`, the header menus, `ShopPhotos` on Home); optional `position` (object-position).
- `components/LoginPrompt` – guest message + Log In button, text passed as a prop (Checkout, Orders, OrderDetail).
- `components/PasswordInput` – Joy `Input` with an Eye / EyeOff show/hide button on the right (`type="button"`, "Show password"/"Hide password"), hidden by default; takes every `Input` prop except `type`/`endDecorator`. Used on the Auth page and in the change password form.
- `components/TitledPage` (header, title, optional intro line, footer; also around the info pages), `components/SendForm` (fields locked while sending, error, button) and `components/FormDone` (the thank you, gets the focus) – the review page and the contact page.
- `components/SelectField` (label + list to choose from; country, topic, order), `components/TextAreaField` (long text with a counter that turns red), `components/FieldNote` (small text or error under a field).
- `components/WrittenText` – a text somebody wrote, with its line breaks. `components/OrderLink` – "Order #A1B2C3" as a link (My reviews, My messages).
- `components/LoginHelp` – "Can't log in? Contact us", in the account menu of guests and on the Auth page.
- `components/FormField` – label + Joy `Input`, optional helper text or `error` (sets `aria-invalid`, because Joy doesn't; `focusFirstError` looks for it). `components/FormError` – red error text inside a form (`null` shows nothing).
- `components/AddressForm` and `components/AddressActions` (Edit / Delete / Make default buttons) – shared by Checkout and My Page, together with the hook `features/address/useAddressActions(onChanged?)` (`saveNew`, `saveChanges`, `remove` with confirm dialog, `makeDefault`). The pages decide which view opens next.
- `AddressForm` depends on the country: `CountrySelect` (`lib/useCountries` → `GET /settings/countries`, "Try again" on failure, form stays usable), then `KoreanAddressFields` (with `AddressSearch`) or `ForeignAddressFields`. Another country clears the fields, the saved country brings its values back (`getValuesForCountry`). A search result clears Details only when it replaces a different address (`applyFoundAddress`). KR never has city/region. `validateAddressForm` has the same rules, order and messages as the backend's `Address.service.ts`; in PATCH, `""` removes a field.
- `components/MemberAvatar` – round member photo in any `size`; the first letter of the username without a photo or when it can't be loaded (My Page, account drawer).
- Shared by Checkout and OrderDetail: `components/SummaryLayout` (main column + summary column, one column under 860px), `components/OrderItems` ("Items" box of `OrderItemRow`s with photos; `renderAction` puts something under an item, e.g. the review button), `components/AddressText` (address lines with city, region and country name; a missing country is South Korea; takes a saved address or an order's address copy). `components/OrderStatusLabel` is shared by Orders and OrderDetail.
- `pages/<Name>/index.tsx` + `<Name>.module.css` – route pages; page-only subcomponents nest inside (e.g. `pages/Home/BrandVideo`).
- `css/globals.css` – global classes like `fullBleed` (`100cqw` of `#root`, never `100vw`: that has the scrollbar in it; don't give anything around it another `container-type`) and `visuallyHidden` (text only for screen readers); `index.css` / `App.css` – base styles.

## Fonts
- Two fonts, set only in `src/theme.ts`; never set a `font-family` in pages or components.
  - `display` = Bebas Neue: only the logo and page and section titles (Joy levels `h1` to `h4`), also the product name as the title of the product page. It shows small letters as capitals, so never use it for usernames, emails or other text people must read correctly. It has no Korean letters; those come from Pretendard, in bold because the titles have weight 700.
  - `body` = Pretendard: everything else, also box titles (`title-lg`, e.g. "Your Cart", "Items").
- `index.css` passes the body font on to plain HTML, buttons, inputs and the SweetAlert popups. `CssBaseline` sets no font, because Joy's theme has no `body1`.
- Pretendard comes from the `pretendard` package (variable font, dynamic subset, imported in `main.tsx`), so the browser downloads only the letters it needs. Bebas Neue comes from Google Fonts (`index.html`).

## Data flow
Main pattern: component → `dispatch(thunk)` → service class method → `axios` to `${VITE_SERVER_API}/...` → `result.data` / `result.data.data` → reducer `extraReducers` update state → component reads via `useAppSelector`.
- Services are instantiated at module level (`const productService = new ProductService()`); each method wraps the call in try/catch, `console.log("ERROR, <method>:", err)` and rethrows. Methods that send a password (`signup`, `login`, `changePassword`, `deleteAccount`) log only `getApiErrorMessage(err)`, because the axios error contains the sent data.
- Thunks are mostly thin (`return await service.x()`); `orderSlice` and `addressSlice` thunks also show alerts and use `rejectWithValue`; `cart/checkout` rejects with the backend message.
- Components check results with `.unwrap()` (AuthModal) or `thunk.fulfilled.match(result)` (CartDrawer, Checkout).
- Not everything goes through Redux: `ProductListing`, `SearchModal` (300 ms debounce), `CollabDetail`, `ChangePasswordForm`, `DeleteAccountForm`, the size guide (`useSizeGuide`), the contact form, My messages (`useMyMessages`) and My likes (`useLikedProducts` → `LikeService.getLikedProducts`) and Home (`useLoadedLists`) call services directly with local `useState`.
- Backend product data is denormalized per type (`clothName`/`accessoryName` …); use the getters in `lib/types/product.ts` instead of reading fields directly.
- Photos, sizes and stock come only from the colors (`clothColors` / `accessoryColors`: `ColorEntry` in `lib/types/productColor.ts`), through `getProductColors`, `findProductColor` (unknown → first color), `getColorImages`, `getProductImage` (cards, search) and `getSizeStock`. Never use the backend's old `clothImages`, `clothVariants`, `accessoryImages`, `accessoryVariants`. A product without colors shows the placeholder photo and "Sold out".
- Stars and number of reviews of a product come only from `getProductRating` / `getProductReviewCount` (missing fields = 0). They are not kept anywhere else: cards and the product page load again when they open, so they are new after writing, changing or deleting a review.

## Shop pages (`pages/Shop`: `/clothes`, `/men`, `/women`, `/accessories`)
- One page and one `components/ProductListing` for all four. `SHOP_PAGES` in `lib/utils/shopPages.ts` is the only list of them (address, menu name, title, text, `photos`, `type` for the request, `person`, `menuParts`); routes, header and pages read it. `/clothes` is not in the header; other pages link to it.
- `PageIntro` (title, text, `IntroPhotos`) has the only text sizes of these pages. `photos` in `SHOP_PAGES`: one or more, side by side in the same size (480px high), each with its own `position`, chosen so that no head is cut off at 1280, 1440 and 1920px; check these widths again with a new photo. A photo that can't be loaded is removed with its space, and the others take its place.
  - `/clothes` shares `/shop-men.webp` and `/shop-women.webp` with the home page.
- Menu data: `menu` slice (`fetchMenu`, `GET /product/menu`), loaded once by `AppLayout`; only a failed load runs again ("Try again" of the list). `isAnswered` with `menu: null` = it failed: the header shows the three words as links without menus and no Collabs, the filters show everything. `useShopWords` (`features/menu`) is the only rule for Women: only with categories for women (unisex clothes count), its place stays free while loading (`isWaiting`). The header and Home use it.
- Address: `/women?category=LEGGINGS&sort=popular&page=2`, also `sale=true` and `for=men|women` (Accessories). `useShopFilters` reads and writes it with `lib/utils/shopFilters.ts`; links to a shop page with filters come from `getShopUrl(page, filters)` there; newest first is not in the address, wrong values are ignored, a new filter drops the page and is a step for Back.
- `FilterSidebar`: `FilterButtons` (Accessories), `FilterSection` (a button around `FilterOptions`, the list of choices that the Size guide page uses too) "Sort by" and "Product type" (closed: "Product type: Leggings"; start closed up to 860px), "Only sale". `useFilterChoices` shows only what the menu data has for this page, plus a filter that is on. The menu data has one category list for all accessories, so with Men or Women a category can be empty.
- `ListingHeader`: number of products and "Clear filters" (the sorting stays). An error shows `LoadError`.
- `useListPosition` remembers for each visit (router key + address) where the list stood and how high it was: in memory, in sessionStorage (`underdogs_list_positions`) for a refresh. Measured from the list, so a missing photo above it changes nothing.
- Category names come only from `getCategoryName` (`lib/utils/category.ts`): "Sports bras", "Bottles & shakers".

## Header menu (`components/MainMenu`)
- `useMenuOpening` (called in `StoreHeader`) is the only place that opens and closes: after 100 ms on a word, at once from word to word, 250 ms after the mouse left; at once with Esc, a click outside, a followed link, a new page, or when the search, cart or account menu opens.
  - It listens on the document and finds the word by `data-menu-word` on the `<li>` of `MenuItem`; the open menu is inside that `<li>`, and only a word with a menu has the attribute.
  - `quietWord`: a word whose menu was closed under the mouse opens again only after the mouse has left it. Outside the hook, because every page has its own header.
  - A click on Men, Women or Accessories opens the page, a tap opens the menu. Collabs is a button. The arrow buttons open and close with the keyboard and touch; a mouse click never closes.
- The arrows are always visible (not without menu data) and stand in the 24px between the words, so the words keep their places.
- `MenuPanel` is measured from the page, not from the header: don't give the header or `.layout` a position. `ShopMenu` = categories, "Featured", newest product; `CollabMenu` = names and the photo of the one pointed at. Their links are built in `lib/utils/shopMenu.ts`. "New" and "All men" are the same address, because newest first is the normal order.

## Home page (`pages/Home`)
- `HomeBanner`, `ShopPhotos` ("Shop men", "Shop women"; `/shop-men.webp` and `/shop-women.webp` are added to `public/` by the owner, a dark background without them), Best Sellers, `BrandVideo`, New Drops, `CollabRow` (gone without collabs).
- Best Sellers and New Drops are one component, `ProductRow` (`title`, `load`, `sort`). Both mix clothes and accessories, but "See all" opens `/clothes`, `/men` or `/women`, because no page has both.
- `useLoadedLists(firstChoice, load)`: one list per choice, loaded the first time it is chosen and kept until Home closes. Answers are saved under their own choice, so a late one never shows under another; a failed choice loads again when chosen again. The three rows load on their own.
- `globals.css`: `lineUnder` / `lineShown` (the orange line under words of the header and the choices), `darkBottom` (dark layer behind white text on a photo or video).

## Footer and info pages
- `components/Footer`: dark, `fullBleed`, rendered by each page. `.layout` (`App.css`) is a column at least as high as the window.
  - `Footer` also has the only space above it (`.space`): exactly 64px, more on a short page, so the footer stands at the bottom of the window. It removes the bottom margin of the part right before it. A page must not add its own space at its end (no bottom padding), and nothing may stand between `.space` and the page's last part.
- All its links come from `getFooterGroups` (`lib/utils/footerLinks.ts`). Men and Women follow `useShopWords`; Collabs (`/#collabs`, id `COLLABS_ID` on `CollabRow`) only with collabs in the menu data.
- `components/TextPage` shows Returns, Our story, Terms and Privacy from their `TextPageData` (`lib/texts/`: path, title = name in the footer, intro, parts, `contactUrl`). A text can have links in it. New text page = one file, one entry in `App.tsx`, one in `footerLinks.ts`.
- The privacy text says what is really saved: change it together with new data, browser storage or other companies' scripts.
- `pages/Shipping`: `TextPage` with `ShippingCosts` (`fetchShipping`) and `CountryList` (`useCountries`) above its parts. They load and fail on their own; no price while loading or after an error, and never a price or country in the texts.
- `pages/SizeGuide` (`GET /product/size-guides`): `useGuideChoice` keeps the person and category in local state; `lib/utils/sizeGuideList.ts` has the rules (UNISEX for both, always type and category because both types have OTHERS, a person without tables has no button).

## Product page (`pages/ProductDetail`, route `/product/:id?color=white`)
- `index.tsx` loads the product; `ProductOverview` shows photos, color, size and `AddToCartButton` ("Choose a size" / "Add to cart" / "Sold out" when every size of the color is 0).
- `useProductColor`: the color lives in the URL (set with `replace`, so Back leaves the product); none or unknown → first color. A real color the product no longer has → first color plus `MissingColorNote` ("This product is no longer available in Black." with a link to the shop). `useProductChoice`: color + size; the size stays if the new color has it in stock, else it is cleared.
- `ProductUnavailable` ("This product is no longer available." + "Shop clothes") on `product.error`: `"NOT_FOUND"` (404, or a product with status DELETED, which the backend still sends) or `"FAILED"` (other text).
- `SizeGuide/`: the "Size guide" button (only when there is a table; nothing while loading or after an error) and its window.
  - `useSizeGuide(productId)` calls `ProductService.getSizeGuide` (`GET /product/:id/size-guide`, `null` = no table) directly; the answer is kept with its product id, so the table of another product never shows.
  - `SizeGuideModal` (Joy `Modal`: Escape, click outside, focus back on the button) with `FilterButtons` for the unit and the shared `SizeGuideTable` (scrolls sideways, size column stays) and `SizeGuideTableRow` (the chosen size: background + hidden ", your size"). The backend leaves out sizes without numbers, so the chosen size may have no row.
  - `lib/utils/sizeGuide.ts`: the only cm → inches calculation (`formatMeasurement`; "–" = empty) and `getMeasureNote` ("Measured flat, in cm"; shoes: "In cm").
  - `lib/utils/lengthUnit.ts` + `lib/useLengthUnit.ts` (also for the Size guide page): the saved unit, else inches for `en-US` browsers, else cm.
- `RatingLink` under the price: "★ 4.6 (12 reviews)", scrolls to the reviews; "No reviews yet" is plain text.
- `RelatedProducts`: "You may also like"; keeps its place while loading, gone without products or after an error. Then "Reviews" is the last section, and its last review has no space under it.
- `ProductReviews/`: the section "Reviews" above "You may also like", with the product id as `key`.
  - `useProductReviews` calls `ReviewService.getProductReviews` (`GET /product/:id/reviews?page=&photos=true`, 10 per page) directly. Every change (page, filter, retry) makes a new query object and only the answer of that object is shown. The last good answer keeps the numbers and pages visible while loading or after an error. A page that is gone → the last page. Page and filter are not in the URL.
  - `ReviewsContent`: `RatingSummary` (always about all reviews) left; "With photos", `ReviewList` and `Pagination` right. A new page scrolls to the start of the list, the filter doesn't scroll; while loading the list keeps its height, so the page doesn't jump.
  - `PhotoViewer`: Joy `Modal` with the photos of one review; buttons and arrow keys, after the last comes the first.
- `ProductGallery` has the color as `key`, so another color starts at its first photo.

## End of a login
- Three ways, all in `memberSlice`: `logout.fulfilled`, `accountDeleted` (after the backend deleted the account) and `sessionExpired` (a 401). Slices use the shared matchers, never `logout.fulfilled` directly:
  - `isLoginOver` (all three): clears `member.user`/`update` and resets `order`, `address`, `like`, `review` and `news`. `member.status` stays, so pages show their login prompt.
  - `isCustomerLeaving` (logout and account deleted): also empties the cart, in localStorage too. After a 401 the cart stays, so the customer can log in again and continue.
- `sessionGuard` remembers `member.loginNumber` (goes up when a login ends) for each request sent by a logged-in customer. The first 401 of that login dispatches `sessionExpired` and shows the backend's message once. Requests of guests (also the login check on app load) and late answers of an earlier login log nobody out.
- `/member/login`, `/member/signup` and `/member/logout` are not guarded. A 401 on logout means the login was already over, so the `logout` thunk counts it as success.
- Errors of an ended login are marked (`lib/utils/sessionErrors.ts`): `sweetErrorHandling` and `cart/checkout` skip them, so the message never shows twice.
- Answers that come after the end of a login are ignored: `address` and `news` keep `runningRequests` (`lib/utils/runningRequests.ts`), `order`, `like` and `review` use their own request ids.
- A wrong password inside the account (change password, delete account) must stay a 400 in the backend; a 401 would log the customer out.

## Where state lives
- Redux:
  - `member.user` (current member or null), `member.status` (the `fetchMe` login check; pages wait for it before treating someone as a guest).
  - `member.update` (`{ requestId, kind }` or null) – the running My Page change (`updateProfile`, `uploadPhoto`, `deletePhoto`). Only one runs at a time (`condition`), because each answer is the whole member. The end of a login clears it, so a late answer is ignored. Read it with `selectMemberUpdateKind`.
  - `product.current/currentId/related/relatedStatus/status/error`. Only the latest requests (`currentRequestId`, `relatedRequestId`) may set them; the page shows them only when `currentId` is its own id and resets them when it closes.
  - `cart.items/checkoutStatus/error/shipping/shippingStatus` (an item is one product + `itemColor` + size, see `isSameItem`; carts saved before colors have no `itemColor`: `refreshCart` gives them the first color and its photo and merges equal items; `error` is shown in CartDrawer, null after a 401 already shown by `sessionGuard`; `shipping` from `GET /settings/shipping`, null if not loaded; only the latest request, `shippingRequestId`, may set it). The cart never shows a fee ("Calculated at checkout"), only the note about free shipping in Korea.
  - `order.unpaid/unpaidStatus` – the unpaid order (`fetchUnpaidOrder`, `GET /member/mine?orderStatus=IN_CART`, picked by `findCheckoutOrder`), for Checkout and the bar on My orders. Kept while loading again; null after it was paid or cancelled. Only the latest request (`unpaidRequestId`) may set it.
  - `order.history` – the page of My orders loaded last (`fetchOrderHistory({ page, filter, quiet })`, `GET /member/orders`): `orders`, `total` and its `filter`, `hasOrders` (false = no order in any status; an empty filter asks for "All" once to know it), `status`, `isOutdated` (the last quiet load failed; the old page stays), `requestId` (only the latest may set it). The order details show their order from here until the fresh copy is loaded.
  - `OrderDto.orderDelivery` is 0 until the order is paid: "not decided yet", never "free". `isShippingUndecided(order)` (`lib/utils/orderTotals.ts`) also covers orders cancelled before they were paid.
  - `OrderItemDto.itemColor` is missing on old orders; `OrderItemRow` then shows no color (`formatOrderItemDetails`).
  - `OrderDto` has `createdAt`, optional `orderPaidAt` (missing on old orders) and optional `orderAddress` (address copy saved when paid).
  - `order.current/currentId/currentStatus/currentError` – the order details page (`fetchOrderById`, `GET /member/:id`). Pending clears `current`; only the latest request (`currentRequestId`) may set it. `currentError` is `"NOT_FOUND"` (404) or `"FAILED"`.
  - `address.addresses/status/selectedAddressId` (`selectedAddressId` is the address for this order, not the default; kept while it still exists; adding selects the new address). After every successful change on My Page, `selectDefaultAddress` resets it, so Checkout starts with the default.
  - `like.likedIds` (map of liked product ids), `like.pending` (running like/unlike per product, with the heart's previous state), `like.clickedSinceLoad`, `like.loadRequestId`, `like.status`.
    - `likeProduct` / `unlikeProduct` (`PUT` / `DELETE /member/likes/:productId`) are optimistic; a failure puts back only that product and shows `getApiErrorMessage` as a popup. `condition` skips a click while that product's request runs.
    - `fetchLikedIds` (`GET /member/likes/ids`) ignores answers of an older load or after logout, and keeps the state of products clicked since the load started (and of products whose request was already running when it started).
  - Like after login: `AuthModal` navigates to `/auth` with router state `AuthRouteState` (`lib/utils/authForm.ts`: `mode`, `from` = pathname + search, `fromState` = the router state of that page, `likeProductId`). After a successful login/signup the Auth page dispatches `likeProduct` once (not awaited) and `navigate(from ?? "/", { replace: true, state: fromState })`. Nothing is stored in localStorage or the URL.
  - `review.mine` (`{ reviews, toReview }`; kept while loading again, null after a failure, so the buttons disappear; after a failed quiet load it stays and `review.isOutdated` is true), `review.status`, `review.deletingId`. Only the latest load (`loadRequestId`) may set it.
  - `news.news` (`{ reviews, orders, messages }`, true = something new; read it with `selectHasNews`), `news.checkNumber`, `news.runningRequests`, `news.lastRequestAt`; see "News".
  - `order` (including the details page order), `address`, `like`, `review` and `news` reset to their initial state when a login ends (`isLoginOver`, see "End of a login").
- React context: only modal visibility – `useAuthModal()` (`isOpen/open/close`, plus `openToLike(productId)` / `likeProductId` for a guest's heart click; `close()` forgets it; keep `open()` argument-free, it is used as `onClick={open}`), `useSearchModal()` (`isOpenSearch/...`), `useCartModal()` (`isOpenCart/...`).
- localStorage: `underdogs_cart` (cart items; loaded as initial state, saved inside every cart reducer, emptied on logout and account deletion). `underdogs_size_unit` ("cm" or "inches", the size guide's unit; without localStorage it is kept until a reload). The member is not stored; `removeOldMemberData()` in `main.tsx` deletes the `memberData` copy of earlier versions.
- Component state: search query/results, Home page data, selected size (the color is in the URL), Checkout's address view (summary/list/form) and paying flag.

## Checkout page (`pages/Checkout`, route `/checkout`)
- Flow: CartDrawer "Checkout" → `cart/checkout` (`POST /member/orders/bulk`, clears the local cart) → navigate to `/checkout` → choose address → Pay.
- `index.tsx`: shows "Loading..." until `member.status` settles, then `LoginPrompt` (`components/LoginPrompt`) for guests or `CheckoutContent`.
- `CheckoutContent`: `useCheckoutData` loads the unpaid order (`order.unpaid`) and the shipping settings on mount; its `reload()` (after "Try again" or a failed payment) also loads the addresses. Without an IN_CART order with items (`findCheckoutOrder()` in `lib/utils/checkout.ts`): `EmptyCheckout` (or an error if loading failed). Layout (`SummaryLayout`): `DeliveryAddress` + `OrderItems` left, `CheckoutSummary` right (last on phones).
- `DeliveryAddress/`: fetches addresses; switches between summary, list (radio → `selectAddress`, edit/delete/make default) and form. With no saved address it shows the add form directly. Add/update errors show inside the form; delete/default errors are popups.
- `CheckoutSummary`: `useCheckoutTotals(order)` gives one result for the shipping line, the total, the Pay button and the payment (`getCheckoutTotals`: saved `orderTotal` + the fee for the selected address). Without totals (loading, failed → `PricesError`, no address → "Choose an address") no total is shown and Pay is disabled. Pay sends `payOrder({ orderId, addressId, shippingFee })` with the fee shown (the backend answers 400 if it differs), then navigates to `/orders`. After a failed payment Pay stays disabled until `reload()` is done. "Cancel order" deletes the order after a confirm dialog.

## My orders page (`pages/Orders`, route `/orders`)
- History of paid orders; it never pays. Reached from the account menu (`AuthModal` "My orders" button, logged in only) and after paying.
- `index.tsx`: same layout and login handling as Checkout (title "My orders", `LoginPrompt` for guests), then `OrderHistory`.
- Page and filter live in the URL (`/orders?status=DELIVERED&page=2`): `usePageParam` and `useOrderFilterParam` (none for "All", unknown = "All", a new filter drops the page). Filters and texts in `lib/utils/orderFilter.ts`; "All" leaves `status` out of the request (an empty one is a 400).
- The backend filters and sorts: 10 per page, newest first, no unpaid orders and none that were cancelled before they were paid.
- `OrderHistory`: "Loading your orders..." until both the first page and the unpaid order are answered. Then `UnpaidOrderBar` (light yellow, on every page and filter, links to `/checkout`, shows only the products' total; no bar if its load failed) and `OrderPages`, or `EmptyOrders` when there is no order at all (`hasOrders`).
  - `useOrderHistory(page, filter, loadNumber)` waits for its own request, so old orders in Redux never show. `useUnpaidOrder` loads once per visit; "Try again" repeats it only if it failed.
  - `OrderPages`: `OrderFilters` (All / Preparing = PAID / Delivered / Cancelled) and `Pagination` stay while `OrderList` between them loads, fails (`LoadError`) or is empty ("No delivered orders."). A new page scrolls to the list and moves the focus there; a filter keeps the focus.
- Links from the list to an order carry the router state `OrderRouteState` (`ordersUrl` = this page and filter; `lib/utils/orderUrl.ts`), also "Write a review" when it opens the order. New links from the list to an order must pass it too.
- `OrderBox`: date, order number, `OrderStatusLabel` (Joy `Chip`: blue/green/grey), `OrderPhotos` (3 photos + "+N"), `OrderTitle` (only the product name is a link; each photo links to its own product) and total with shipping, "View details" link to `/orders/:id`, `OrderReviewLink` (see "Reviews").
- Helpers in `lib/utils/orderHistory.ts`: `formatOrderDate` (`orderPaidAt ?? createdAt`: "30 December 2026", browser time zone), `getOrderNumber` (last 6 of `_id`, capitals), `formatMoreItems`, `formatItemCount`, `ORDER_STATUS_NAMES`.

## My likes page (`pages/Likes`, route `/likes`)
- Opened from the heart icon in `StoreHeader` (aria-label "My likes") and the "My likes" button in the account drawer.
- `index.tsx`: same layout and login handling as Orders (`LoginPrompt` "Please log in to see your likes.").
- `LikedProducts`: `ProductGrid` + `Pagination`, 8 per page. Skeletons until both the products and the liked ids (`like.status` not idle/loading) are done; `LoadError` with "Try again" on failure (never the empty message); `EmptyLikes` with "Shop clothes".
- `useLikedProducts()` uses `useProductPage`. The list is a snapshot: unliking keeps the card (empty heart) until the next load.
- The page is in the URL (`usePageParam`).

## My Page (`pages/MyPage`, route `/my-page`)
- Opened with "My Page" in the account drawer. `index.tsx`: same login handling as Orders, then `MyPageMenu` + `<Outlet />`. New section = one child `<Route>` in `App.tsx` + one entry in `SECTIONS` (`MyPageMenu`). Sections use `MyPageSection` (box, title, optional note).
- `Profile/` (index route): `ProfilePhoto` (saved immediately; errors under the buttons) and `ProfileForm`. While one change runs, the buttons of the other are disabled.
- `ProfileForm` fills its fields once from the member, so photo changes keep unsaved text; it sends only changed fields (`getProfileChanges`), an empty phone removes it.
- `Addresses/` (`/my-page/addresses`): loading, `LoadError`, or `SavedAddresses` (list of `AddressRow`s without radios, form below it). `formId` is `"new"`, the edited address id or null; deleting the edited address closes the form.
- `Reviews/` (`/my-page/reviews`): see "Reviews". `Messages/` (`/my-page/messages`): see "Contact us". Both use `MyPageList.module.css`.
- `Security/` (`/my-page/security`): two boxes, `ChangePasswordForm` and `DeleteAccount`. Both forms use `PasswordField` and `HiddenEmail`.
- `ChangePasswordForm` has three `PasswordField`s (label + `PasswordInput`). It calls `MemberService.changePassword` (`PATCH /member/password`) directly, not through a thunk, so passwords never reach a Redux action. Errors show in the form; fields are read-only while saving; success empties them and shows "Password changed" until the next typing. `HiddenEmail` (visually hidden, read-only, `autoComplete="username"`, skipped by Tab and screen readers) is there for password managers; keep it.
- `DeleteAccount`: the button opens `DeleteAccountForm` in the same box (not a popup); `autoFocus` moves the focus to the password and, after "Keep my account", back to the button. The form calls `MemberService.deleteAccount` (`DELETE /member/account`) directly, so the password never reaches Redux. Errors show in the box. After success: Home with `replace`, `accountDeleted()`, toast. Back may then show the My Page login prompt.
- Phone (`lib/utils/profile.ts`): Korean numbers get hyphens while typing; text starting with "+" stays as typed. `normalizePhone` (same as the backend's; `+82 10...` → `010...`) is used to compare, check and send.
- Helpers: `lib/utils/memberRules.ts` (the only username and new password rules, also used by signup in `authForm.ts`; login never checks the length), `lib/utils/profile.ts` (validation, `formatPhone`, `toPhoneInput`), `lib/utils/photoFile.ts` (type and 5 MB check). Same rules as the backend.

## Reviews
- One review per product, only of delivered orders. `ReviewService`: `GET`/`POST /member/reviews`, `PUT`/`DELETE /member/reviews/:id`; multipart with the JSON `review` and the files `photos` (`new:0` = first file). PUT replaces everything, so all photos are always sent.
- Review page (`pages/Review`), new or existing: `ReviewContent` → `ReviewForm` → `ReviewSaved`.
  - `loadReviewSubject` (`features/review`) loads what the review is about, once per visit and not from Redux. New: the item from `toReview`, else from the order in `?order=` (or the latest orders), because `toReview` has only the newest item of a product. Already reviewed → redirect to the edit page.
  - `useReviewForm`: values, checks (`lib/utils/reviewForm.ts`, same rules and messages as the backend's `reviewInput.ts`), sending. It calls the service directly; after saving, the page dispatches `fetchMyReviews`.
  - Expired login: `features/review/reviewDraft.ts` (`createFormDraft`) keeps the typed values and photos in memory only and gives them back to the same customer. Forgotten after leaving, saving, logout, reload, or another customer's login. Never store it: it has height and weight.
  - The thank you text differs for a review hidden by the store or a product that is gone (`product: null`).
- Buttons read `review.mine` (loaded by `useLoadMyReviews(loadNumber)`, 0 = not yet; nothing while loading or after an error). `OrderItemReviewLink` on order details; `OrderReviewLink` on My orders (one product to review → form, more → order; `getOrderReviewUrl` counts products, not items).
- My Page `Reviews/`: `ProductsToReview` (only if there are any; the first 3, then "Show all (8)" / "Show less"; `BoughtOn`: "Bought on 27 December 2026 · Order #A1B2C3" from `toReview[].order`), then `WrittenReviews` (10 per page, page in the URL, cut in the browser because the order buttons need all reviews). A hidden review can be changed, not deleted.

## Contact us (`pages/Contact`, route `/contact?topic=ORDER&order=<id>`)
- For guests and customers. `MessageService`: `POST /member/messages` with and without a login, `GET /member/messages?page=` (own ones, 10 per page). At most 5 messages per hour (429).
- Topic and order live in the address (`useContactParams`, set with `replace`); links come from `getContactUrl(topic, orderId?)` in `lib/utils/contactUrl.ts`. Everything typed is in `features/contact/contactDraft.ts`: it stays after logging in, logging out or the end of a login, and is forgotten after sending or leaving.
- `useSender`: `checking`, `guest` or `customer`. Every field keeps its place during the login check; only topic and message can be used then.
- `useContactForm`: the draft, checks (`lib/utils/contactForm.ts`, same rules and messages as the backend's `messageInput.ts`), sending, the focus on the first wrong field. Errors under their field (a 404 is about the order), other texts of the backend above the button.
- `sendContactMessage`: without a session the backend takes a customer for a guest and answers 400, not 401. After a 400 it therefore checks the login with `getMe`, so `sessionGuard` can log out and the guest form opens.
- `OrderSelect`: the 10 newest orders (`loadOrderChoices`) and the one in the address if it is older. Only orders that were paid once (`isInOrderHistory`, like the backend's `visibleOrders`); from an order that never was, `OrderHelpLink` opens the form without it.
- `ContactSent` shows only in the visit (router key) the message was sent in; a link to the page again opens a new form.
- My messages (`pages/MyPage/Messages`): `useMyMessages` = `useNewsPage("messages")` + `useListPage`, no slice.

## News (the red dots)
- The store replied to a review (`reviews`), changed an order (`orders`) or answered a message (`messages`). `NewsService`: `GET /member/news`, `POST /member/news/seen` `{ page }`; both answer with what is new.
- `NewsDot`: on `AccountButton` (any news), in the account menu ("My Page" = reviews and messages, "My orders") and in `MyPageMenu` (`news` of an entry). Takes no space; screen readers hear "My orders, new".
- `features/news/useNewsChecks` (once, in `AppLayout`) is the only place with the timing: after the login check or a login, on a new pathname, back in the tab, every 60 s. `checkNews` skips guests, a hidden tab, a running request and the first 5 s after the last request. Errors stay silent and keep the last answer; a request is stopped after 10 s.
- `features/news/useNewsPage(page, isOutdated)`, for My reviews, My orders and My messages: marks the page as seen, then returns a higher `loadNumber`, which starts the load (0 = wait, 1 = first, more = quiet, the list stays visible). Again after each check that finds news for this page, or if the last quiet load failed. If marking fails or takes over 5 s, the list loads anyway. My orders also loads my reviews again, for "Write a review".
- `markNewsSeen` stops a running check and waits for an earlier mark, so there are never two news requests at the same time. In a hidden tab nothing is marked; that happens after the customer comes back.

## Order details page (`pages/OrderDetail`, route `/orders/:id`)
- `index.tsx`: "Back to my orders" link (`getOrdersUrl(location.state)`: the page and filter it was opened from, else `/orders`; also in `OrderNotFound`), then the same login handling as Checkout, then `OrderDetailContent`.
- `OrderDetailContent`: dispatches `fetchOrderById(id)`. Shows the fresh `current` once loaded, else the same-id order from `order.history` right away; "Loading..." only when neither exists (e.g. after a refresh). `OrderNotFound` on 404 (even over the list copy), an error text on other failures only when nothing is shown; redirects IN_CART orders to `/checkout`.
- `OrderDetails`: `OrderHeading` (title "Order #XXXXXX", date, status), then `SummaryLayout` with `OrderAddressBox` (the order's saved `orderAddress`, never the member's current addresses) + `OrderItems`, and `OrderSummaryBox` (`PriceSummary`, no shipping line when `isShippingUndecided`; no actions, only `OrderHelpLink` "Need help with this order?" to the contact form).

## Code style
- Function components, named exports (`export function CartDrawer()`); pages use `export default function`. Props typed with a local `type XProps`.
- Styling with CSS Modules (`import styles from "./X.module.css"`, camelCase class names) plus Joy components (`Typography level=...`, `Button`, `Drawer`, `IconButton`, `Card`, `AspectRatio`, `Input`). Inline `sx` / `slotProps` for Joy-specific tweaks. Joy's `Typography` ignores margins set in CSS modules (its own margin wins), so set Typography spacing with `sx` (e.g. `sx={{ mb: 5 }}`); the same applies to `color` (see `SummaryRow`). Joy imported both per-path (`@mui/joy/Button`) and from the barrel (`@mui/joy`).
- Section comments: `//* NAME` in slices/components, `//! ------- method -------` above service methods.
- Import alias `@/` → `src/` (vite.config.ts + tsconfig paths). Code mixes `@/` and relative `../../` imports; prefer `@/` in new code.
- One component per file. A small component used by only one parent goes in its own file in the parent's folder. Helper functions go in src/lib/utils.
- Types via `import type` (`verbatimModuleSyntax` is on). Status strings: `"idle" | "loading" | "succeeded" | "failed"`.

## Method size
- Each method or function does one job. If it does several, split it into small, clearly named helpers (private methods in classes).
- The main method should read like a list of steps, like `payOrder` in the backend's `Order.service.ts` (separate backend repo).
- Avoid deep nesting. Return or throw early instead.
- Do not split code that is already short and clear just to make more methods.
- Apply this to new and changed code only. Do not refactor other code unless asked.

## User feedback (errors / success)
- All popups go through `src/lib/sweetAlert.ts`: `sweetErrorHandling(err)` (shows `err.response.data.message`, else `Messages.error1`), `sweetTopSmallSuccessAlert(msg)` (top-right toast), `sweetConfirmDialog(title, text)` (returns boolean; optional 3rd and 4th argument: the texts of the two buttons; used by `CheckoutSummary`, `useAddressActions`, `ProfilePhoto`, `ReviewPhotos`, `ReviewActions`, `confirmLeaving`), plus `sweetTopSuccessAlert` and `sweetFailureProvider`.
- Used in: `pages/Auth` (validation with `Messages.error3`, welcome toasts), `AuthModal` (logout), `orderSlice` (pay/cancel), `addressSlice` (delete/default), `likeSlice` (failed like/unlike), `sessionGuard` (login ended by the backend), `DeleteAccountForm` (toast).
- Loading/empty/error states are inline `Typography` text ("Loading...", "Your cart is empty.", red error text on Checkout/Orders) or `ProductCardSkeleton` from `components/Loader`.
- Many fetch failures only `console.log`/`console.error` and show nothing to the user (SearchModal, CollabDetail).

## Commands
- `npm install`
- `npm run dev` – Vite dev server
- `npm run build` – `tsc -b && vite build`
- `npm run lint` – oxlint (`.oxlintrc.json`: react, typescript, oxc plugins)
- `npm run preview` – serve the built app
- Env (`.env`, git-ignored): `VITE_SERVER_API` – backend base URL. No test setup exists.

## Known issues, unfinished work, inconsistencies (as of 2027-01-01)
- `lib/config.ts` exports `serverApi` from `VITE_API_URL`, which is not defined in `.env` and is unused; services each re-read `VITE_SERVER_API`.
- `CartService.deleteOrder` (duplicate of `OrderService.deleteOrder`) and `CartService.cancelOrder` are unused; only `createOrderBulk` is used.
- Two different `Product` types: card shape in `components/ProductCard` vs backend union in `lib/types/product.ts`.
- Phone layout (planned as its own step; measured at 375px, where the content is 279px wide):
  - The header needs about 615px: the words, logo and icons stand in one row and the logo touches the words. Under about 1060px the logo is not exactly in the middle.
  - `ProductGrid` always has 4 columns, also on My likes and the collab pages.
  - On the shop pages the filters (220px) stay left of the products, so the page is about 860px wide and scrolls sideways.
  - The two photos of `/clothes` stay side by side, so they are very narrow.
- `OrderService.getMyOrders` fetches max 50 orders; without a status it is only used by the review page, for links without an order id.
- `OrderService` defines its own `OrderDto` types instead of `lib/types/order.ts`; `lib/types/order.ts` imports from `../enums/order.enum.js`.
- `CartItem.module.css` defines `.qty` twice.
- oxlint warnings: `set-state-in-effect` (SearchModal, CollabDetail) and `only-export-components` (all three contexts).
- Commented-out `ClothType` code in `lib/enums/clothes.enum.ts`; stray "adjust path to your store types" comment in `cartSlice.ts`.
