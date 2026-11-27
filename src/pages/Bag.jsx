import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import OurPromise from "../components/OurPromise";
import { useBag } from "../components/BagContext";
import { useWishlist } from "../components/WishlistContext";
import { photos, products } from "./ProductCollection";

const formatPrice = (amount) => `₹${amount.toLocaleString("en-IN")}`;

function productFor(id) {
  const product = typeof id === "string" ? products[0] : products.find((item) => item.image === id);
  if (!product) throw new Error(`Unknown bag product: ${id}`);
  return product;
}

export default function Bag() {
  const { bag, setBag } = useBag();
  const { setWishlist } = useWishlist();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const subtotal = bag.reduce((total, item) => total + productFor(item.id).price * item.quantity, 0);
  const estimatedTax = Math.round(subtotal * 0.03);

  function updateQuantity(id, amount) {
    setBag((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  }

  function removeItem(id) {
    setBag((current) => current.filter((item) => item.id !== id));
    setMessage("Item removed from this preview bag.");
  }

  function moveToWishlist(id) {
    const wishlistId = typeof id === "string" && id.startsWith("bag-sample-") ? id.replace("bag-sample-", "sample-bag-") : id;
    setWishlist((current) => current.includes(wishlistId) ? current : [...current, wishlistId]);
    setBag((current) => current.filter((item) => item.id !== id));
    setMessage("Item moved to your preview wishlist.");
  }

  function applyCode(event) {
    event.preventDefault();
    setMessage("Privilege codes are not connected yet. No discount has been applied.");
  }

  return (
    <MainLayout>
      <main className="font-['Poppins',sans-serif] text-[#292326]">
        <nav aria-label="Breadcrumb" className="mx-auto w-[88%] max-w-[1440px] py-6 text-[10px] text-[#9c9089] lg:w-[75%]">
          <a href="#home">Home</a><span className="mx-2">/</span><span>Shopping Bag</span>
        </nav>
        <section className="bg-[#fcf8f2]">
          <div className="mx-auto w-[88%] max-w-[1440px] py-10 lg:w-[75%]">
            <span className="text-[9px] font-medium tracking-[0.14em] text-[#660033]">— &nbsp;BAGS</span>
            <h1 className="mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-none font-medium text-[#660033] sm:text-[42px]">Your Shopping Bags</h1>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto w-[88%] max-w-[1440px] lg:w-[75%]">
            <p className="mb-5! text-[10px] leading-5 text-[#9b8d85]">Demo bag: items and prices are illustrative and kept only during this visit. Tax is an estimate; delivery charges require confirmation.</p>
            {message && <p role="status" aria-live="polite" className="sticky top-2 z-10 mb-4! rounded-sm border border-[#eee4da] bg-[#fcf8f2] p-3 text-xs text-[#660033]">{message}</p>}
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] lg:gap-10">
              <div className="space-y-3">
                {bag.length ? bag.map(({ id, quantity }) => {
                  const product = productFor(id);
                  const name = typeof id === "string" ? "Heritage Emerald Necklace" : product.name;
                  return (
                    <article key={id} className="flex gap-4 border border-[#e9e3df] bg-white p-3 sm:gap-6 sm:p-5">
                      <img src={photos[`../assets/product-collection/image-${product.image}.jpg`]} alt={name} className="h-28 w-24 shrink-0 object-cover sm:h-36 sm:w-36" />
                      <div className="min-w-0 flex-1">
                        <span className="text-[9px] tracking-[0.12em] text-[#b8a495]">{product.category.toUpperCase()} · DEMO PIECE</span>
                        <h2 className="mt-1! font-['Poppins',sans-serif]! text-xs! font-medium">{name}</h2>
                        <p className="mt-1! border-b border-[#eee4da] pb-2 text-[9px] text-[#b1a097]">Preview piece</p>
                        <span className="mt-2 block text-[9px] text-[#b1a097]">Price</span>
                        <strong className="text-xs text-[#660033]">{formatPrice(product.price)}</strong>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <div className="flex items-center rounded-sm border border-[#eee4da] bg-[#fcf8f2]">
                            <button type="button" aria-label={`Decrease quantity of ${name}`} disabled={quantity === 1} onClick={() => updateQuantity(id, -1)} className="h-9 w-9 text-sm! disabled:opacity-40">−</button>
                            <span aria-label={`Quantity: ${quantity}`} className="min-w-5 text-center text-xs">{quantity}</span>
                            <button type="button" aria-label={`Increase quantity of ${name}`} onClick={() => updateQuantity(id, 1)} className="h-9 w-9 text-sm!">+</button>
                          </div>
                          <button type="button" aria-label={`Move ${name} to wishlist`} onClick={() => moveToWishlist(id)} className="grid h-9 w-9 place-items-center text-[#867b75] hover:text-[#660033]"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5" aria-hidden="true"><path d="M20 5.5a5 5 0 0 0-7 0l-1 1-1-1a5 5 0 0 0-7 7L12 20l8-7.5a5 5 0 0 0 0-7Z" /></svg></button>
                          <button type="button" aria-label={`Remove ${name} from bag`} onClick={() => removeItem(id)} className="grid h-9 w-9 place-items-center text-[#867b75] hover:text-[#660033]"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 3v7m4-7v7" /></svg></button>
                        </div>
                      </div>
                    </article>
                  );
                }) : (
                  <div className="border border-[#e9e3df] p-8 text-center">
                    <h2 className="font-['Cormorant_Garamond',serif] text-[28px] font-medium text-[#660033]">Your bag is empty</h2>
                    <p className="mt-3! text-xs text-[#9b8d85]">Explore the collection or your wishlist for preview pieces.</p>
                    <a href="#wishlist" className="mt-6 inline-block rounded-md bg-[#660033] px-6 py-3 text-xs text-white">View Wishlist</a>
                  </div>
                )}
              </div>

              <aside aria-label="Order summary" className="border border-[#eee4da] bg-[#fcf8f2] p-6 shadow-[0_6px_18px_rgba(80,40,30,0.06)] sm:p-8">
                <h2 className="font-['Cormorant_Garamond',serif] text-[30px] leading-none font-medium text-[#a17c55]">Order Summary</h2>
                <form onSubmit={applyCode} className="mt-6 border-b border-[#eee4da] pb-6">
                  <label htmlFor="privilege-code" className="text-[10px] text-[#8b7b72]">Atelier Privilege Code</label>
                  <div className="mt-2 flex gap-2">
                    <input id="privilege-code" value={code} onChange={(event) => setCode(event.target.value)} required placeholder="TRY ROYAL10 OR BRIDAL15" className="h-11 min-w-0 flex-1 rounded-sm border border-[#eee4da] bg-white px-3 text-[10px]! text-[#504743] outline-none focus:border-[#660033]" />
                    <button type="submit" className="min-h-11 rounded-sm border border-[#660033] px-4 text-[9px]! tracking-[0.1em] text-[#660033] hover:bg-[#660033]/5">APPLY</button>
                  </div>
                </form>
                <dl className="space-y-3 border-b border-[#eee4da] py-6 text-[10px]">
                  <div className="flex justify-between gap-4"><dt className="text-[#9b8d85]">Subtotal</dt><dd className="font-medium">{formatPrice(subtotal)}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#9b8d85]">Jewellery GST (3% estimate)</dt><dd className="font-medium">{formatPrice(estimatedTax)}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#9b8d85]">Insured Vault Delivery</dt><dd className="text-right font-medium">To be confirmed</dd></div>
                </dl>
                <div className="flex items-center justify-between gap-4 pt-5 text-sm"><span className="text-[#766861]">Estimated Total</span><strong>{formatPrice(subtotal + estimatedTax)}</strong></div>
                <button type="button" disabled={!bag.length} onClick={() => setMessage("Checkout is not connected yet. No order has been placed.")} className="mt-5 min-h-11 w-full rounded-md bg-[#660033] px-4 text-[10px]! font-medium tracking-[0.12em] text-white hover:bg-[#810e49] disabled:cursor-not-allowed disabled:opacity-50">PROCEED TO BUY &nbsp; →</button>
                <div className="mt-6 space-y-2 border-t border-[#eee4da] pt-5 text-[10px] leading-5 text-[#a1938a]">
                  <p>♧ &nbsp; Shipping and insurance are subject to confirmation.</p>
                  <p>◇ &nbsp; Please confirm hallmarking and certification for each piece.</p>
                </div>
              </aside>
            </div>
          </div>
        </section>
        <OurPromise />
      </main>
    </MainLayout>
  );
}
