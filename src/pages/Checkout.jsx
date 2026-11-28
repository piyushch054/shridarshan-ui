import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { useBag } from "../components/BagContext";
import { bagProductName, formatPrice, getBagTotals, productFor } from "../bagData";
import { photos } from "./ProductCollection";

const labelClass = "block text-[10px] font-medium text-[#403734]";
const fieldClass = "mt-2 block h-11 w-full rounded-sm border border-[#e9ded5] bg-white px-3 text-xs! text-[#504743] outline-none focus:border-[#660033]";

export default function Checkout() {
  const { bag } = useBag();
  const [payment, setPayment] = useState("upi");
  const [message, setMessage] = useState("");
  const { subtotal, estimatedTax, total } = getBagTotals(bag);

  function submitOrder(event) {
    event.preventDefault();
    if (!bag.length) {
      setMessage("Your bag is empty. Add a preview piece before continuing.");
      return;
    }
    window.location.hash = "order-confirmation";
  }

  return (
    <MainLayout>
      <main className="font-['Poppins',sans-serif] text-[#292326]">
        <nav aria-label="Breadcrumb" className="mx-auto w-[88%] max-w-[1440px] py-6 text-[10px] text-[#9c9089] lg:w-[75%]">
          <a href="#home">Home</a><span className="mx-2">/</span><a href="#bag">Bag</a><span className="mx-2">/</span><span>Checkout</span>
        </nav>

        <section className="bg-[#fcf8f2]">
          <div className="mx-auto w-[88%] max-w-[1440px] py-10 lg:w-[75%]">
            <span className="text-[9px] font-medium tracking-[0.14em] text-[#660033]">— &nbsp;CHECKOUT</span>
            <h1 className="mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-none font-medium text-[#660033] sm:text-[42px]">Complete Your Purchase</h1>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto w-[88%] max-w-[1440px] lg:w-[75%]">
            <p className="mb-5! text-[10px] leading-5 text-[#9b8d85]">Checkout preview only. Details are not sent or saved, and no payment or order will be processed. Prices and tax are illustrative; delivery charges require confirmation.</p>
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(300px,2fr)]">
              <form id="checkout-form" onSubmit={submitOrder} className="space-y-4">
                <section className="border border-[#eee4da] bg-[#fcf8f2] p-6 sm:p-8">
                  <h2 className="font-['Cormorant_Garamond',serif] text-[30px] leading-tight font-medium text-[#660033]">1. Client &amp; Shipping Details</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-6">
                    <label className={`${labelClass} sm:col-span-6`}>Full Name<input name="name" autoComplete="name" required className={fieldClass} /></label>
                    <label className={`${labelClass} sm:col-span-3`}>Email Address<input name="email" type="email" autoComplete="email" required className={fieldClass} /></label>
                    <label className={`${labelClass} sm:col-span-3`}>Mobile Number (10 digits)<input name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[0-9]{10}" maxLength="10" title="Enter a 10-digit mobile number" required className={fieldClass} /></label>
                    <label className={`${labelClass} sm:col-span-6`}>Street Address<input name="address" autoComplete="street-address" required className={fieldClass} /></label>
                    <label className={`${labelClass} sm:col-span-2`}>City<input name="city" autoComplete="address-level2" required className={fieldClass} /></label>
                    <label className={`${labelClass} sm:col-span-2`}>State<input name="state" autoComplete="address-level1" required className={fieldClass} /></label>
                    <label className={`${labelClass} sm:col-span-2`}>PIN Code<input name="pin" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{6}" maxLength="6" title="Enter a 6-digit PIN code" required className={fieldClass} /></label>
                  </div>
                </section>

                <fieldset className="border border-[#eee4da] bg-white p-6 sm:p-8">
                  <legend className="sr-only">Payment Option</legend>
                  <h2 className="font-['Cormorant_Garamond',serif] text-[30px] leading-tight font-medium text-[#660033]">2. Payment Option</h2>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {[
                      { value: "upi", label: "UPI", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="1" /><path d="M10 6h4m-3 12h2" /></svg> },
                      { value: "card", label: "Card", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 9h18M6 15h4" /></svg> },
                    ].map((option) => (
                      <label key={option.value} className={`flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-md border text-[10px] text-[#514945] focus-within:ring-2 focus-within:ring-[#660033] ${payment === option.value ? "border-[#cdb6c1] bg-[#fcf8fa]" : "border-[#e9e3df] bg-white"}`}>
                        <input type="radio" name="payment" value={option.value} checked={payment === option.value} onChange={(event) => setPayment(event.target.value)} className="sr-only" />
                        {option.icon}<span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                  <p className="mt-4! text-[10px] leading-5 text-[#9b8d85]">Payment selection is for preview only. Do not enter payment details.</p>
                </fieldset>
              </form>

              <aside aria-label="Order summary" className="border border-[#eee4da] bg-[#fcf8f2] p-6 shadow-[0_6px_18px_rgba(80,40,30,0.06)] sm:p-8">
                <h2 className="font-['Cormorant_Garamond',serif] text-[30px] leading-none font-medium text-[#a17c55]">Order Summary</h2>
                <div className="mt-6 space-y-4 border-b border-[#eee4da] pb-6">
                  {bag.length ? bag.map(({ id, quantity }) => {
                    const product = productFor(id);
                    return (
                      <div key={id} className="flex items-center gap-3">
                        <img src={photos[`../assets/product-collection/image-${product.image}.jpg`]} alt={bagProductName(id)} className="h-14 w-14 shrink-0 object-cover" />
                        <div className="min-w-0 flex-1">
                          <h3 className="font-['Poppins',sans-serif]! text-[10px]! font-medium">{bagProductName(id)}</h3>
                          <p className="mt-1! text-[9px] text-[#a1938a]">Demo piece · Qty {quantity}</p>
                        </div>
                        <strong className="text-[10px]">{formatPrice(product.price * quantity)}</strong>
                      </div>
                    );
                  }) : <p className="text-xs text-[#9b8d85]">Your bag is empty. <a href="#bag" className="text-[#660033] underline">Return to bag</a></p>}
                </div>
                <dl className="space-y-3 border-b border-[#eee4da] py-6 text-[10px]">
                  <div className="flex justify-between gap-4"><dt className="text-[#9b8d85]">Subtotal</dt><dd className="font-medium">{formatPrice(subtotal)}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#9b8d85]">Jewellery GST (3% estimate)</dt><dd className="font-medium">{formatPrice(estimatedTax)}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#9b8d85]">Insured Shipping</dt><dd className="text-right font-medium">To be confirmed</dd></div>
                </dl>
                <div className="flex items-center justify-between gap-4 pt-5 text-sm"><span className="text-[#766861]">Estimated Total</span><strong>{formatPrice(total)}</strong></div>
                <button type="submit" form="checkout-form" disabled={!bag.length} className="mt-5 min-h-11 w-full rounded-md bg-[#660033] px-4 text-[10px]! font-medium text-white hover:bg-[#810e49] disabled:cursor-not-allowed disabled:opacity-50">Place Order · {formatPrice(total)}</button>
                {message && <p role="status" aria-live="polite" className="mt-4! text-xs leading-5 text-[#660033]">{message}</p>}
                <p className="mt-6! border-t border-[#eee4da] pt-5 text-[10px] leading-5 text-[#a1938a]">◇ &nbsp; Shipping, insurance and certification details require confirmation.</p>
              </aside>
            </div>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}
