# Rainy Days

![Rainy Days homepage](images/readme-screenshot.webp)

An e-commerce website for Rainy Days, an outdoor jacket brand. Visitors can browse jackets, view product details, add items to a cart and go through a full checkout.

[View the live site](https://pauladerderian.github.io/rainy-days-paula-derderian/)

## Description

This project was built in two stages as part of my Front-End Development studies at Noroff:

1. **Cross Course Project (HTML & CSS):** I designed the site in Figma and built a responsive, multi-page website with semantic HTML and CSS.
2. **JavaScript 1:** I extended the same project with JavaScript. Products are now fetched from the Rainy Days API, and the cart and checkout work dynamically.

Main features:

- Product data fetched live from the Rainy Days API (async/await)
- Products filtered by women's and men's categories
- Dynamic product page with size selection and add to cart
- Shopping cart with add, remove and quantity controls, saved across pages with localStorage
- Multi-step checkout (shipping, payment, review) with a calculated order summary
- Order confirmation page with a random order number
- Loading indicators and error handling for all API calls
- Mobile-first responsive design (mobile, tablet and desktop)
- CSS-only burger menu

### Pages

- **Home:** hero section and featured products
- **Women / Men:** product lists by category
- **Product:** product details, size selection and add to cart
- **Checkout:** multi-step checkout with order summary
- **Order confirmation:** confirmation with order number
- **Gear:** coming soon page
- **Blog:** blog list and two articles
- **About Us / Work With Us / Contact Us:** company pages
- **Terms, Privacy, Cookies, Returns, Shipping & Payments:** info pages

### Project structure

```
index.html             Homepage
category/              Women and men product lists
product/index.html     Product page
checkout/              Checkout and order confirmation
js/shared.js           Code used on every page (API, prices, basket, cart)
js/home.js             Homepage products
js/category.js         Women / men product lists
js/product.js          Product page
checkout/checkout.js   Checkout steps and order summary
styles.css             All styles
```

### Improvements (Portfolio 1)

For my portfolio, I reviewed the project again, used my teachers' feedback and focused on valid code, accessibility and better JavaScript.

**Cross Course Project (HTML & CSS):**

- Fixed all HTML validation errors (35+ errors down to 0), for example a `div` inside a `label`
- Fixed the heading hierarchy on all pages (no skipped levels)
- Removed unnecessary `aria-label`s and added hidden text for the icon-only burger menu
- Added a label to the newsletter field
- Added visible focus styles for keyboard users
- Allowed zooming on mobile
- Moved inline styles to the stylesheet
- Fixed all CSS validation errors
- Made page titles consistent
- Gave product, cart and checkout images a consistent size and shape
- Removed unused images, icons and font files, and added a `.gitignore`

**JavaScript 1:**

- Show sale prices (`discountedPrice` when `onSale` is true) on product cards, the product page, the cart and the checkout totals
- Moved the product page to `/product/index.html` as required
- Split the JavaScript into one file per page, with shared code in `js/shared.js`
- Calculate the cart and checkout totals from the basket data instead of reading them from the page, and removed the `window.refreshCheckoutTotals` workaround
- Separate error messages for "product not found" and "could not connect", with a "Try again" button
- Added a CSS loading spinner
- Removed hardcoded reviews and materials that were the same for every product
- Replaced inline styles set by JavaScript with CSS classes
- Improved the order summary layout and fixed inconsistent indentation in `checkout.js`

## Built With

- HTML5
- CSS3
- Vanilla JavaScript (Fetch API, async/await)
- [Rainy Days API](https://docs.noroff.dev/docs/v2/e-commerce/rainy-days) (Noroff)
- [Figma](https://www.figma.com/design/VoJlLrrgbcAX10QokFaZHa/AW05CA.DERDERIAN.P.?node-id=201-752&t=5Ug88X5yspWXnJAT-1) for the design

No frameworks or libraries were used.

## Getting Started

### Installing

1. Clone the repo:

```bash
git clone https://github.com/pauladerderian/rainy-days-paula-derderian.git
```

2. No dependencies to install. The project uses plain HTML, CSS and JavaScript.

### Running

Open `index.html` in your browser, or use the Live Server extension in VS Code.

An internet connection is needed, because the products are loaded from the Rainy Days API.

## Contributing

This is a school project, so I'm not taking contributions. Feedback is very welcome though. Feel free to open an issue or contact me.

## Contact

[My front-end portfolio](https://pauladerderian.github.io/portfolio-paula-derderian/)

[My UX/UI portfolio](https://pauladerderian.com)

[My LinkedIn page](https://www.linkedin.com/in/pauladerderianjuarez/)

## Acknowledgments

- My teachers at Noroff for their feedback.
- AI use: I used Claude (September and December 2026) to help me understand JavaScript concepts, check my work against the brief, debug, and review the HTML and CSS for my portfolio improvements. I also used it to generate the first draft of the text for the legal and info pages (terms, privacy, cookies, returns, shipping).
- I used Figma's AI agent to help organise the component library in my Figma file. All the design work, and the building of the website, is my own.
