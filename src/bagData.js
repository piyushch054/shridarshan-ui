import { products } from "./pages/ProductCollection";

export const formatPrice = (amount) => `₹${amount.toLocaleString("en-IN")}`;

export function productFor(id) {
  const product = typeof id === "string" ? products[0] : products.find((item) => item.image === id);
  if (!product) throw new Error(`Unknown bag product: ${id}`);
  return product;
}

export function bagProductName(id) {
  return typeof id === "string" ? "Heritage Emerald Necklace" : productFor(id).name;
}

export function getBagTotals(bag) {
  const subtotal = bag.reduce((total, item) => total + productFor(item.id).price * item.quantity, 0);
  const estimatedTax = Math.round(subtotal * 0.03);
  return { subtotal, estimatedTax, total: subtotal + estimatedTax };
}
