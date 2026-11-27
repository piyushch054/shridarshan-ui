import { useRef, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import OurPromise from "../components/OurPromise";
import { useWishlist } from "../components/WishlistContext";
import hero from "../assets/product-collection/hero.png";

export const photos = import.meta.glob("../assets/product-collection/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});

export const products = [
  { image: 3, name: "Heritage Pendant Necklace", category: "Necklaces", pendant: true, price: 185000, metal: "22k Antique Mewari Gold", gemstone: "Zambian Emeralds", availability: "Immediate Delivery" },
  { image: 4, name: "Blue Drop Earrings", category: "Earrings", price: 48000, metal: "18k Rose Gold", gemstone: "Zambian Emeralds", availability: "Immediate Delivery" },
  { image: 5, name: "Floral Necklace Set", category: "Necklaces", price: 142000, metal: "18k Rose Gold", gemstone: "Golconda Polki Diamonds", availability: "Bespoke Made to Order" },
  { image: 6, name: "Classic Statement Ring", category: "Rings", price: 76000, metal: "18k Rose Gold", gemstone: "Golconda Polki Diamonds", availability: "Immediate Delivery" },
  { image: 7, name: "Traditional Pendant Necklace", category: "Necklaces", pendant: true, price: 210000, metal: "22k Antique Mewari Gold", gemstone: "Burmese Rubies", availability: "Bespoke Made to Order" },
  { image: 8, name: "Heritage Earrings", category: "Earrings", price: 92000, metal: "24k Pure Kundan Foil", gemstone: "Burmese Rubies", availability: "Immediate Delivery" },
  { image: 9, name: "Bridal Necklace Set", category: "Necklaces", price: 345000, metal: "24k Pure Kundan Foil", gemstone: "Basra Natural Pearls", availability: "Bespoke Made to Order" },
  { image: 10, name: "Radiant Statement Ring", category: "Rings", price: 118000, metal: "18k Rose Gold", gemstone: "Golconda Polki Diamonds", availability: "Bespoke Made to Order" },
  { image: 11, name: "Pearl Drop Earrings", category: "Earrings", price: 58000, metal: "22k Antique Mewari Gold", gemstone: "Basra Natural Pearls", availability: "Immediate Delivery" },
];

const categories = ["All", "Necklaces", "Earrings", "Rings", "Bangles", "Bracelets", "Pendants", "Chains", "Mangalsutras"];
const giftCategories = ["All", "Corporate Gifts", "Wedding & Return Gifts", "Festive Gifting", "Birthdays & Anniversaries", "Baby & New Beginnings", "Pendants"];
const giftOccasions = {
  3: ["Corporate Gifts", "Festive Gifting"],
  4: ["Birthdays & Anniversaries", "Baby & New Beginnings"],
  5: ["Wedding & Return Gifts", "Birthdays & Anniversaries"],
  6: ["Birthdays & Anniversaries"],
  7: ["Wedding & Return Gifts", "Festive Gifting"],
  8: ["Corporate Gifts", "Festive Gifting"],
  9: ["Wedding & Return Gifts"],
  10: ["Birthdays & Anniversaries"],
  11: ["Baby & New Beginnings", "Corporate Gifts"],
};
const filterGroups = [
  { key: "metal", title: "PRECIOUS METAL", options: ["22k Antique Mewari Gold", "24k Pure Kundan Foil", "18k Rose Gold"] },
  { key: "gemstone", title: "GEMSTONE", options: ["Golconda Polki Diamonds", "Zambian Emeralds", "Burmese Rubies", "Basra Natural Pearls"] },
  { key: "availability", title: "AVAILABILITY", options: ["Immediate Delivery", "Bespoke Made to Order"] },
];
const maxPrice = 500000;

export function CollectionGrid({ gift = false }) {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("low");
  const [filters, setFilters] = useState({ metal: [], gemstone: [], availability: [] });
  const [priceLimit, setPriceLimit] = useState(maxPrice);
  const { wishlist, setWishlist } = useWishlist();
  const [expanded, setExpanded] = useState(null);
  const [resetMessage, setResetMessage] = useState("");
  const categoriesRef = useRef(null);

  function toggleFilter(key, option) {
    setResetMessage("");
    setFilters((current) => ({
      ...current,
      [key]: current[key].includes(option)
        ? current[key].filter((item) => item !== option)
        : [...current[key], option],
    }));
  }

  function resetFilters() {
    setCategory("All");
    setSort("low");
    setFilters({ metal: [], gemstone: [], availability: [] });
    setPriceLimit(maxPrice);
    setResetMessage("Filters reset. Showing all preview pieces.");
  }

  const visibleProducts = products
    .filter((product) =>
      (category === "All" || (category === "Pendants" && product.pendant) || (gift ? giftOccasions[product.image].includes(category) : product.category === category))
      && product.price <= priceLimit
      && Object.entries(filters).every(([key, selected]) => selected.length === 0 || selected.includes(product[key]))
    )
    .sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      return sort === "high" ? b.price - a.price : a.price - b.price;
    });

  return (
        <section className={`mx-auto w-[90%] max-w-[1440px] lg:w-[75%] ${gift ? "pb-12 sm:pb-16" : "py-12 sm:py-16"}`}>
          <div ref={categoriesRef} className="flex flex-wrap gap-2" aria-label="Product categories">
            {(gift ? giftCategories : categories).map((item) => (
              <button key={item} type="button" aria-pressed={category === item} onClick={() => { setCategory(item); setResetMessage(""); }} className={`rounded-full border px-4 py-2 text-[10px]! transition-colors ${category === item ? "border-[#660033] bg-[#660033] text-white" : "border-[#eadedb] bg-transparent text-[#765b64] hover:border-[#660033]"}`}>
                {item === "All" ? `All (${products.length})` : item}
              </button>
            ))}
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10">
            <aside className="rounded-sm bg-white p-6 text-[#3d3332]" aria-label="Filters">
              <div className="flex items-center justify-between">
                <h2 className="font-['Cormorant_Garamond',serif] text-[26px] font-medium">Filters</h2>
                <button type="button" onClick={resetFilters} className="min-h-11 min-w-11 text-[9px]! tracking-[0.1em] text-[#660033]">RESET</button>
              </div>
              <p role="status" aria-live="polite" className="mt-1! text-[10px] text-[#660033]">{resetMessage}</p>
              <p className="mt-3! text-[10px] leading-5 text-[#9b8a80]">Filters use sample attributes{gift ? " and occasions" : ""}, not verified product specifications.</p>
              {filterGroups.map(({ key, title, options }) => (
                <fieldset key={key} className="mt-7 border-0 p-0">
                  <legend className="mb-3 text-[9px] font-medium tracking-[0.1em] text-[#a99381]">{title}</legend>
                  {options.map((option) => (
                    <label key={option} className="mb-2 flex items-center gap-2 text-[10px] text-[#827773]">
                      <input type="checkbox" checked={filters[key].includes(option)} onChange={() => toggleFilter(key, option)} className="h-3 w-3 accent-[#660033]" />{option}
                    </label>
                  ))}
                </fieldset>
              ))}
              <div className="mt-7">
                <label htmlFor="collection-price" className="text-[9px] font-medium tracking-[0.1em] text-[#a99381]">VALUE · UP TO ₹{priceLimit.toLocaleString("en-IN")}</label>
                <input id="collection-price" type="range" min="0" max={maxPrice} step="5000" value={priceLimit} onChange={(event) => { setPriceLimit(Number(event.target.value)); setResetMessage(""); }} className="mt-3 w-full accent-[#660033]" />
                <div className="mt-2 flex justify-between text-[9px] text-[#ad9c92]"><span>₹0</span><span>₹5,00,000+</span></div>
              </div>
            </aside>

            <div className="min-w-0">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-[10px] text-[#816b68]">
                <span>Demo only: prices, specifications and availability are illustrative.</span>
                <label className="flex items-center gap-2">Sort by:
                  <select value={sort} onChange={(event) => { setSort(event.target.value); setResetMessage(""); }} className="rounded-sm border border-[#eee2dc] bg-white px-3 py-2 text-[10px] text-[#5a454a]">
                    <option value="low">Low to High</option>
                    <option value="high">High to Low</option>
                    <option value="name">Name A–Z</option>
                  </select>
                </label>
              </div>
              {visibleProducts.length ? (
                <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3">
                  {visibleProducts.map((product) => (
                    <article key={product.image} className="min-w-0">
                      <div className="relative overflow-hidden bg-[#eee8e2]">
                        <img src={photos[`../assets/product-collection/image-${product.image}.jpg`]} alt={product.name} className="aspect-square w-full object-cover" />
                        <button type="button" aria-label={`${wishlist.includes(product.image) ? "Remove" : "Add"} ${product.name} ${wishlist.includes(product.image) ? "from" : "to"} demo wishlist`} aria-pressed={wishlist.includes(product.image)} onClick={() => setWishlist((current) => current.includes(product.image) ? current.filter((id) => id !== product.image) : [...current, product.image])} className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-white/70 text-[#660033]">
                          <svg viewBox="0 0 24 24" className={`h-4 w-4 stroke-current ${wishlist.includes(product.image) ? "fill-current" : "fill-none"}`} strokeWidth="1.4" aria-hidden="true"><path d="M20 5.5a5 5 0 0 0-7 0l-1 1-1-1a5 5 0 0 0-7 7L12 20l8-7.5a5 5 0 0 0 0-7Z" /></svg>
                        </button>
                      </div>
                      <div className="pt-4">
                        <span className="text-[9px] tracking-[0.12em] text-[#b8a495]">{product.category.toUpperCase()}</span>
                        <h3 className="mt-1! font-['Poppins',sans-serif]! text-xs! font-medium">{product.name}</h3>
                        <span className="mt-1 block text-[9px] text-[#b1a097]">{wishlist.includes(product.image) ? "Saved for this visit · Demo" : "Preview piece"}</span>
                        <div className="mt-4 flex items-end justify-between gap-2">
                          <div><span className="block text-[9px] text-[#b1a097]">Price</span><strong className="text-xs text-[#660033]">₹{product.price.toLocaleString("en-IN")}</strong></div>
                          <button type="button" aria-expanded={expanded === product.image} aria-controls={`collection-details-${product.image}`} onClick={() => setExpanded((current) => current === product.image ? null : product.image)} className="text-[9px]! text-[#660033]">{expanded === product.image ? "Close details ↑" : "Details ↗"}</button>
                        </div>
                        {expanded === product.image && (
                          <div id={`collection-details-${product.image}`} className="mt-4 border-t border-[#eee2da] pt-3 text-[10px] leading-5 text-[#766861]">
                            <p>Demo specifications (not verified):</p>
                            <p>Metal: {product.metal}</p>
                            <p>Gemstone: {product.gemstone}</p>
                            <p>Availability: {product.availability}</p>
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              ) : <p className="py-16! text-center text-sm text-[#8d7c74]">No preview pieces in this category yet.</p>}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#eee2da] pt-6">
                <span aria-live="polite" className="text-[10px] text-[#a99589]">Showing {visibleProducts.length} of {products.length} preview pieces</span>
                <button type="button" onClick={() => { resetFilters(); categoriesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="rounded-sm border border-[#660033] px-5 py-3 text-[9px]! font-medium tracking-[0.12em] text-[#660033] hover:bg-[#660033]/5">VIEW ALL DESIGNS &nbsp; ↗</button>
              </div>
            </div>
          </div>
        </section>
  );
}

export default function ProductCollection() {
  return (
    <MainLayout>
      <main className="bg-[#fcf8f2] font-['Poppins',sans-serif] text-[#292326]">
        <section className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[#675649] bg-cover bg-center text-center text-white sm:min-h-[380px] lg:min-h-[450px]" style={{ backgroundImage: `url(${hero})`, backgroundPosition: "center 43%" }}>
          <div className="absolute inset-0 bg-black/35" aria-hidden="true" />
          <div className="relative mx-auto w-[90%] max-w-[950px] py-12">
            <span className="text-[9px] font-medium tracking-[0.18em] text-[#f4e4d8]">IMPERIAL HEIRLOOMS / MEWARI ROYAL CRAFT</span>
            <h1 className="mt-4! font-['Cormorant_Garamond',serif] text-[42px] leading-[0.98] font-medium sm:text-[62px] lg:text-[78px]">The Archival Collection —<br />Ready to Acquire</h1>
            <p className="mx-auto mt-5! max-w-[520px] text-xs leading-6 text-[#f7ede6]">Hand-selected heritage pieces, crafted to be cherished.<br className="hidden sm:block" /> Explore our collection of timeless jewellery.</p>
          </div>
        </section>
        <CollectionGrid />
        <OurPromise />
      </main>
    </MainLayout>
  );
}
