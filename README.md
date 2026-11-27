# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Shridarshan pages

The home page uses `MainLayout` to share `Navbar` and `Footer`, with the page content in `pages/Home.jsx`. The account icon opens the existing sign-in flow; the brand logo on the account screens returns home. Navigation between the home and account screens uses URL fragments.

Home-page product images and prices are illustrative previews derived from the supplied design. Registration, product details, wishlist, shopping bag, story videos, newsletter subscriptions and footer social links are not connected to services. The savings calculator is an illustrative estimate, not a live gold price or investment projection.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
