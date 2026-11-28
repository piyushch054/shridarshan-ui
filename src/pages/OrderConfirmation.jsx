import MainLayout from "../layouts/MainLayout";
import { useBag } from "../components/BagContext";
import { bagProductName, formatPrice, getBagTotals, productFor } from "../bagData";
import { photos } from "./ProductCollection";

export default function OrderConfirmation() {
  const { bag } = useBag();
  const { estimatedTax, total } = getBagTotals(bag);

  return (
    <MainLayout>
      <main className="flex min-h-[680px] items-center justify-center bg-white px-4 py-12 font-['Poppins',sans-serif] text-[#292326] sm:py-16">
        <section aria-labelledby="confirmation-title" className="relative w-full max-w-[582px] border border-[#e1d9cf] bg-[#fdf9f3] px-6 py-10 shadow-[0_8px_35px_rgba(70,50,40,0.12)] sm:px-12 sm:py-12">
          <a href="#checkout" aria-label="Close confirmation preview and return to checkout" className="absolute top-5 right-5 grid h-10 w-10 place-items-center text-[#292326] hover:text-[#660033]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
          </a>

          <div className="pt-6 text-center">
            <svg viewBox="0 0 48 48" fill="none" stroke="#388247" strokeWidth="2" className="mx-auto h-12 w-12" aria-hidden="true"><circle cx="24" cy="24" r="20" /><path d="m15 24 6 6 12-13" /></svg>
            <p className="mt-4! text-[10px] tracking-[0.12em] text-[#a17c55]">DEMO PREVIEW · NO ORDER PLACED</p>
            <h1 id="confirmation-title" className="mt-3! font-['Cormorant_Garamond',serif] text-[42px] leading-none font-medium text-[#241a1e] sm:text-[48px]">Thank You</h1>
            <p className="mt-3! text-xs leading-5 text-[#8e8179]">This is a preview only. No payment was collected and no order was placed.</p>
          </div>

          <div className="mt-8 space-y-4 border-b border-[#e7ded5] pb-6">
            {bag.length ? bag.map(({ id, quantity }) => {
              const product = productFor(id);
              return (
                <div key={id} className="flex items-center gap-4">
                  <img src={photos[`../assets/product-collection/image-${product.image}.jpg`]} alt={bagProductName(id)} className="h-16 w-16 shrink-0 object-cover" />
                  <div className="min-w-0 flex-1">
                    <h2 className="font-['Poppins',sans-serif]! text-xs! font-medium">{bagProductName(id)}</h2>
                    <p className="mt-1! text-[10px] text-[#9b8d85]">Demo piece · Qty {quantity}</p>
                  </div>
                  <strong className="text-xs">{formatPrice(product.price * quantity)}</strong>
                </div>
              );
            }) : <p className="text-center text-xs text-[#9b8d85]">Your preview bag is empty.</p>}
          </div>

          <dl className="space-y-4 border-b border-[#e7ded5] py-6 text-xs">
            <div className="flex justify-between gap-4"><dt className="text-[#8e8179]">Jewellery GST (3% estimate)</dt><dd className="font-medium">{formatPrice(estimatedTax)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-[#8e8179]">Insured Shipping</dt><dd className="text-right font-medium text-[#8e8179]">To be confirmed</dd></div>
          </dl>
          <div className="flex items-center justify-between gap-4 pt-6 text-sm"><span className="text-[#766861]">Estimated Total</span><strong>{formatPrice(total)}</strong></div>
          <p className="mt-3! text-[10px] leading-5 text-[#9b8d85]">Prices and tax are illustrative; delivery charges are not included.</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href="#product-collection" className="flex min-h-11 items-center justify-center rounded-md bg-[#660033] px-4 text-center text-xs text-white! hover:bg-[#810e49]">Continue Shopping</a>
            <a href="#home" className="flex min-h-11 items-center justify-center rounded-md border border-[#9b8d85] px-4 text-center text-xs text-[#766861] hover:border-[#660033] hover:text-[#660033]">Return Home</a>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}
