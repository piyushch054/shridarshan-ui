# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Shridarshan pages

The home page uses `MainLayout` to share `Navbar` and `Footer`, with the page content in `pages/Home.jsx`. The account icon opens the existing sign-in flow; the brand logo on the account screens returns home. Navigation uses URL fragments; the product detail, product quick view, About Us, collection, jewellery guide, services, contact, gifting, wishlist, shopping bag, checkout, confirmation, profile, My Orders and Manage Address previews are available at `#product-detail`, `#hover-product`, `#about-us`, `#product-collection`, `#jewellery-guide`, `#our-services`, `#contact-us`, `#gifting`, `#wishlist`, `#bag`, `#checkout`, `#order-confirmation`, `#profile`, `#my-orders` and `#manage-address`.

The video dropzone preview is available at `#video-dropzone`. Video selection and validation run locally; videos are not uploaded or saved. Video metadata must be readable by the browser.

The logout confirmation preview is available from the account sidebar or at `#logout`. Sign-out is not connected and does not change an account session.

The Gold Plan design preview is available at `#gold-plan`; the existing `#gold-plans` home section remains unchanged. The calculator is illustrative, and enrollment, payments and tracking are not connected.

Home-page, collection and gifting products are illustrative previews. The collection and gifting filters, sorting, inline details and wishlist operate on sample data in the frontend; prices, specifications, gift occasions and availability are not verified. The wishlist starts with six illustrative pieces and shares selections with the collection and gifting previews for the current visit only. The bag starts with two illustrative pieces and supports quantities, removal and transfers from the wishlist for the current visit only; its tax calculation is illustrative and delivery charges are unconfirmed. The checkout form, payment selection and confirmation are frontend previews: no details are saved or sent and no order or payment is processed. The profile and Manage Address previews keep entered details only while the profile page is open; updates are not connected to a service. My Orders shows a sample order, not actual account history; filters operate on that sample and reordering is not connected. Coupon services are not connected. The services and gifting appointment and contact enquiry forms are previews and do not send requests. Registration, product detail services, story videos, newsletter subscriptions and footer social links are not connected to services. The savings calculator is an illustrative estimate, not a live gold price or investment projection.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
