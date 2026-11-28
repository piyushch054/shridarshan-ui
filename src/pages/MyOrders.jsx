import { useState } from "react";
import necklace from "../assets/my-orders/image-2.jpg";
import earrings from "../assets/my-orders/image-3.jpg";
import { formatPrice } from "../bagData";

const filters = ["All", "Processing", "Shipped", "Delivered"];
const products = [
  { name: "Mewar Royal Polki Choker", description: "Standard adjustable · Quantity: 4", price: 980000, image: necklace },
  { name: "Chandni Basra Jhumkas", description: "One size (pair) · Quantity: 1", price: 92000, image: earrings },
];
const subtotal = products.reduce((sum, product) => sum + product.price, 0);
const estimatedTax = Math.round(subtotal * 0.03);

export default function MyOrders() {
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");
  const visible = filter === "All" || filter === "Delivered";

  return (
    <section aria-labelledby="my-orders-title" className="min-w-0">
      <h2 id="my-orders-title" className="sr-only">My Orders</h2>
      <p className="mb-4! text-[10px] leading-5 text-[#9b8d85]">Sample order preview only. Order history, prices, delivery and payment details are not connected to an account.</p>
      <div aria-label="Filter sample orders" className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => { setFilter(item); setMessage(""); }} className={`min-h-9 rounded-full border px-4 text-[10px]! transition-colors ${filter === item ? "border-[#660033] bg-[#660033] text-white" : "border-[#eee4da] bg-white text-[#8e8179] hover:border-[#660033]"}`}>
            {item === "All" ? "All (1)" : item}
          </button>
        ))}
      </div>
      {message && <p role="status" aria-live="polite" className="sticky top-2 z-10 mt-4! rounded-sm border border-[#eee4da] bg-[#fcf8f2] p-3 text-xs leading-5 text-[#660033]">{message}</p>}

      {visible ? (
        <article className="mt-5 border border-[#e9e3df] bg-white">
          <header className="flex flex-wrap items-start justify-between gap-4 bg-[#fcf8f2] p-5 sm:p-6">
            <div>
              <span className="text-[9px] tracking-[0.12em] text-[#a17c55]">SAMPLE ORDER</span>
              <h3 className="mt-1! font-['Poppins',sans-serif]! text-lg! font-semibold">DEMO-ORDER</h3>
              <p className="mt-1! text-[10px] text-[#9b8d85]">Illustrative order · not a real purchase</p>
            </div>
            <div className="text-left sm:text-right">
              <span className="inline-block rounded-full bg-[#dceedd] px-3 py-1 text-[9px] text-[#388247]">✓ &nbsp; Delivered · sample</span>
              <strong className="mt-2 block text-sm">{formatPrice(subtotal + estimatedTax)}</strong>
            </div>
          </header>

          <div className="divide-y divide-[#eee4da]">
            {products.map((product) => (
              <div key={product.name} className="flex gap-4 p-5 sm:p-6">
                <img src={product.image} alt={product.name} className="h-20 w-20 shrink-0 object-cover sm:h-24 sm:w-24" />
                <div className="min-w-0">
                  <h4 className="font-['Cormorant_Garamond',serif] text-[20px] leading-tight font-medium">{product.name}</h4>
                  <p className="mt-1! text-[10px] text-[#9b8d85]">Sample · {product.description}</p>
                  <strong className="mt-2 block text-xs">{formatPrice(product.price)}</strong>
                  <button type="button" onClick={() => setMessage("Product links for sample orders are not connected.")} className="mt-2 text-[10px]! text-[#660033] hover:underline">View jewellery ↗</button>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-6 border-t border-[#eee4da] p-5 sm:grid-cols-3 sm:p-6">
            <div>
              <h4 className="font-['Cormorant_Garamond',serif] text-[18px] font-medium">♧ &nbsp; Insured vault courier</h4>
              <p className="mt-2! text-[10px] leading-5 text-[#9b8d85]">Shipping details are not connected.</p>
            </div>
            <div>
              <h4 className="font-['Cormorant_Garamond',serif] text-[18px] font-medium">▣ &nbsp; Payment details</h4>
              <p className="mt-2! text-[10px] leading-5 text-[#9b8d85]">Payment details are not connected.</p>
            </div>
            <div>
              <h4 className="font-['Cormorant_Garamond',serif] text-[18px] font-medium">Order summary</h4>
              <dl className="mt-2 space-y-2 text-[10px]">
                <div className="flex justify-between gap-3"><dt className="text-[#9b8d85]">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
                <div className="flex justify-between gap-3"><dt className="text-[#9b8d85]">Discount</dt><dd>{formatPrice(0)}</dd></div>
                <div className="flex justify-between gap-3"><dt className="text-[#9b8d85]">Jewellery GST (3% estimate)</dt><dd>{formatPrice(estimatedTax)}</dd></div>
                <div className="flex justify-between gap-3"><dt className="text-[#9b8d85]">Delivery</dt><dd className="text-right">To be confirmed</dd></div>
                <div className="flex justify-between gap-3 border-t border-[#eee4da] pt-3 text-xs"><dt>Total estimate</dt><dd className="font-semibold">{formatPrice(subtotal + estimatedTax)}</dd></div>
              </dl>
            </div>
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eee4da] px-5 py-4 sm:px-6">
            <span className="text-[10px] text-[#a1938a]">Delivery details are unavailable in this preview.</span>
            <div className="flex items-center gap-4">
              <a href="#contact-us" className="text-[10px] text-[#8e8179] underline">Need help?</a>
              <button type="button" onClick={() => setMessage("Reordering sample products is not connected. No items were added to your bag.")} className="min-h-10 rounded-sm border border-[#660033] px-4 text-[9px]! tracking-[0.08em] text-[#660033] hover:bg-[#660033]/5">↻ &nbsp; ORDER AGAIN</button>
            </div>
          </footer>
        </article>
      ) : <p className="mt-5! border border-[#eee4da] bg-[#fcf8f2] p-6 text-xs text-[#8e8179]">No sample orders in {filter.toLowerCase()}.</p>}
    </section>
  );
}
