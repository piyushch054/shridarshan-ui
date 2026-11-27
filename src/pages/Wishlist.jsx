import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import OurPromise from "../components/OurPromise";
import { useWishlist } from "../components/WishlistContext";
import { useBag } from "../components/BagContext";
import { photos, products } from "./ProductCollection";

function BagIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-4 w-4" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2" /></svg>;
}

function TrashIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 3v7m4-7v7" /></svg>;
}

export default function Wishlist() {
  const { wishlist, setWishlist } = useWishlist();
  const { addToBag } = useBag();
  const [message, setMessage] = useState("");

  function removeItem(id) {
    setWishlist((current) => current.filter((item) => item !== id));
    setMessage("Item removed from this preview wishlist.");
  }

  return (
    <MainLayout>
      <main className="font-['Poppins',sans-serif] text-[#292326]">
        <nav aria-label="Breadcrumb" className="mx-auto w-[88%] max-w-[1440px] py-6 text-[10px] text-[#9c9089] lg:w-[75%]">
          <a href="#home">Home</a><span className="mx-2">/</span><span>Wishlist</span>
        </nav>

        <section className="bg-[#fcf8f2]">
          <div className="mx-auto flex w-[88%] max-w-[1440px] flex-wrap items-center justify-between gap-5 py-10 lg:w-[75%]">
            <div>
              <span className="text-[9px] font-medium tracking-[0.14em] text-[#660033]">— &nbsp;CURATED TREASURY</span>
              <h1 className="mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-none font-medium text-[#660033] sm:text-[42px]">Your Wishlist</h1>
            </div>
            <button type="button" disabled={wishlist.length === 0} onClick={() => { addToBag(wishlist); setWishlist([]); window.location.hash = "bag"; }} className="flex min-h-11 items-center gap-2 rounded-md bg-[#660033] px-6 text-xs! text-white hover:bg-[#810e49] disabled:cursor-not-allowed disabled:opacity-50"><BagIcon /> Move All To Bag</button>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto w-[88%] max-w-[1140px] lg:w-[60%]">
            <p className="mb-5! text-[10px] leading-5 text-[#9b8d85]">Demo wishlist: the initial pieces, prices and specifications are illustrative. Items are kept only during this visit.</p>
            {message && <p role="status" aria-live="polite" className="sticky top-2 z-10 mb-4! rounded-sm border border-[#eee4da] bg-[#fcf8f2] p-3 text-xs text-[#660033]">{message}</p>}
            {wishlist.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {wishlist.map((id) => {
                  const sample = typeof id === "string";
                  const product = sample ? products[0] : products.find((item) => item.image === id);
                  if (!product) throw new Error(`Unknown wishlist product: ${id}`);
                  return (
                    <article key={id} className="min-w-0 border border-[#eee4da] bg-white">
                      <img src={photos[`../assets/product-collection/image-${product.image}.jpg`]} alt={product.name} className="aspect-square w-full object-cover" />
                      <div className="p-3">
                        <span className="text-[9px] tracking-[0.12em] text-[#b8a495]">{product.category.toUpperCase()}</span>
                        <h2 className="mt-1! font-['Poppins',sans-serif]! text-xs! font-medium">{sample ? "Heritage Emerald Necklace" : product.name}</h2>
                        <p className="mt-1! border-b border-[#eee4da] pb-2 text-[9px] text-[#b1a097]">{sample ? "Demo piece" : "Saved preview piece"}</p>
                        <span className="mt-2 block text-[9px] text-[#b1a097]">Price</span>
                        <strong className="text-xs text-[#660033]">₹{product.price.toLocaleString("en-IN")}</strong>
                        <div className="mt-3 flex gap-2">
                          <button type="button" onClick={() => { addToBag([id]); window.location.hash = "bag"; }} className="min-h-11 flex-1 rounded-md bg-[#660033] px-3 text-xs! text-white hover:bg-[#810e49]">Buy Now</button>
                          <button type="button" onClick={() => removeItem(id)} aria-label={`Remove ${sample ? "demo item " + id.slice(7) : product.name} from wishlist`} className="grid min-h-11 min-w-11 place-items-center rounded-md border border-[#eee4da] bg-[#fcf8f2] text-[#766861] hover:text-[#660033]"><TrashIcon /></button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center">
                <h2 className="font-['Cormorant_Garamond',serif] text-[28px] font-medium text-[#660033]">Your wishlist is empty</h2>
                <p className="mt-3! text-xs text-[#9b8d85]">Explore the collection and save your favourite preview pieces.</p>
                <a href="#product-collection" className="mt-6 inline-block rounded-md bg-[#660033] px-6 py-3 text-xs text-white">Explore Collection</a>
              </div>
            )}
          </div>
        </section>
        <OurPromise />
      </main>
    </MainLayout>
  );
}
