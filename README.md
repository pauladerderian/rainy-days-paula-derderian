Rainy Days

A multi-page e-commerce website for an outdoor jacket brand, with dynamic product data, a shopping basket, and a full checkout flow.

Built as a vocational school project for a front-end web development program.

Description

The Rainy Days website lets visitors browse jackets by gender/category, view detailed product pages, add items to a basket, and complete a multi-step checkout with a real, dynamically calculated order summary. All product data is fetched live from the Rainy Days API  and the basket persists across every page using localStorage.

Built with:
- HTML5
- CSS3
- Vanilla JavaScript (Fetch API, async/await)
- No frameworks

AI Log

Tool used: Claude Date: September 3–15, 2026 
Purpose: Helped understand JavaScript concepts and made sure I followed the brief (async/await API integration, product rendering, basket and cart logic, multi-step checkout, loading and error states), assisted with debugging, and helped restructure the site's category pages.

Tool used: Claude 
Date: September 3–15, 2026 
Purpose: Generated the initial text content for the Terms and Conditions / Privacy Policy / Cookies / Return Policy / Shipping & Payments 

Features

- Dynamic product data fetched from the Rainy Days API (no hardcoded product data)
- Vanilla JavaScript with async/await (no .then(), no frameworks)
- Product filtering by gender/category
- Product detail pages with size selection
- Shopping basket with add/remove and quantity controls, persisted across pages via localStorage
- Multi-step checkout (Shipping, Payment, Review) with a real, dynamically calculated order summary
- Order confirmation page with a randomly generated order number
- Loading indicators and graceful error handling on all - API calls and asynchronous actions
- Mobile-first responsive design (mobile, tablet, desktop)
- CSS-only burger menu with dropdown navigation
- Semantic HTML5 structure
- GitHub Pages deployment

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

### Improvements (Portfolio 1)

For my portfolio, I reviewed the project again, used my teacher's feedback and focused on valid code and accessibility:

- Fixed all HTML validation errors (35+ errors down to 0), for example a `div` inside a `label`
- Fixed the heading hierarchy on all pages (no skipped levels)
- Removed unnecessary `aria-label`s and added hidden text for the icon-only burger menu
- Added a label to the newsletter field
- Added visible focus styles for keyboard users
- Allowed zooming on mobile
- Moved inline styles to the stylesheet
- Fixed all CSS validation errors
- Made page titles consistent
- Removed unused images (~1.9 MB) and font files, and added a `.gitignore`

## Built With

- HTML5
- CSS3
- Vanilla JavaScript (Fetch API, async/await)
- [Rainy Days API](https://docs.noroff.dev/docs/v2/e-commerce/rainy-days) (Noroff)
- [Figma](https://www.figma.com/) for the design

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

[My portfolio](https://pauladerderian.com)

[My LinkedIn page](https://www.linkedin.com/in/pauladerderianjuarez/)

## Acknowledgments

- My teachers at Noroff for their feedback.
- AI use: I used Claude (September and December 2026) to help me understand JavaScript concepts, check my work against the brief, debug, and review the HTML and CSS for my portfolio improvements. I also used it to generate the first draft of the text for the legal and info pages (terms, privacy, cookies, returns, shipping).
