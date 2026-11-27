import { useState } from "react";
import MainLayout from "../layouts/MainLayout";

const photos = import.meta.glob("../assets/product-detail/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const photo = (number) => photos[`../assets/product-detail/image-${number}.webp`];

const gallery = [
  { image: 1, label: "Front view", alt: "Jharokha Kundan gold necklace" },
  { image: 2, label: "On the muse", alt: "Model wearing traditional gold jewellery" },
  { image: 3, label: "Craft detail", alt: "Artisan working on a Kundan necklace" },
  { image: 4, label: "Bridal styling", alt: "Bridal jewellery styling" },
];

const details = [
  ["Metal & purity", "22KT yellow gold / 916"],
  ["Net gold weight", "18.45 g (approx.)"],
  ["Stone work", "Kundan-set glass & pearl accents"],
  ["Length selected", "18 inches / adjustable"],
  ["Closure", "Adjustable hook & chain"],
  ["Craft origin", "Jaipur, Rajasthan, India"],
  ["Certification", "BIS Hallmark with HUID"],
];

const stories = [5, 6, 7, 8];
const recommendations = [9, 10, 11, 12, 13];
const tabs = ["Description & Specification", "Return Policy", "Care Instruction"];

function Arrow({ direction = "right" }) {
  return <span aria-hidden="true">{direction === "left" ? "←" : "→"}</span>;
}

export default function ProductDetail() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [length, setLength] = useState(18);
  const [quantity, setQuantity] = useState(1);
  const [pinCode, setPinCode] = useState("");
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [storyStart, setStoryStart] = useState(0);
  const [message, setMessage] = useState("");

  function checkDelivery(event) {
    event.preventDefault();
    setMessage("Delivery availability is not connected yet.");
  }

  return (
    <MainLayout>
      <main className="bg-[#fcf8f2] font-['Poppins',sans-serif] text-[#292326]">
        <div className="mx-auto w-[88%] max-w-[1680px] pt-7 sm:pt-10">
          <nav aria-label="Breadcrumb" className="mb-7 text-[10px] text-[#a39790]">
            <a href="#home">Home</a><span className="mx-2">/</span><a href="#collections">Collections</a><span className="mx-2">/</span><span>Jharokha Kundan Gold Necklace</span>
          </nav>

          <section aria-label="Product details" className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[6%]">
            <div className="min-w-0">
              <img src={photo(gallery[selectedImage].image)} alt={gallery[selectedImage].alt} className="aspect-square w-full object-cover" />
              <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-4">
                {gallery.map((item, index) => (
                  <button key={item.label} type="button" aria-label={`View ${item.label}`} aria-pressed={selectedImage === index} onClick={() => setSelectedImage(index)} className="min-w-0 text-left">
                    <img src={photo(item.image)} alt="" className={`aspect-square w-full object-cover ${selectedImage === index ? "outline-2 outline-offset-2 outline-[#660033]" : ""}`} />
                    <span className="mt-2 block text-[9px] text-[#aa9c92]">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="min-w-0 text-[#4c4240]">
              <span className="text-[9px] font-medium tracking-[0.16em] text-[#a17c55]">THE JHAROKHA COLLECTION</span>
              <h1 className="mt-4! font-['Cormorant_Garamond',serif] text-[42px] leading-[1.02] font-medium text-[#660033] sm:text-[56px]">Jharokha Kundan<br />Gold Necklace</h1>
              <p className="mt-3! text-xs text-[#ad9c92]">A timeless expression of heritage craftsmanship</p>
              <button type="button" onClick={() => setMessage("Customer reviews are not connected yet.")} className="mt-4 text-left text-xs! text-[#660033]"><span aria-hidden="true">★★★★★</span> &nbsp;4.9 | 128 reviews</button>
              <div className="mt-5 flex flex-wrap items-baseline gap-4">
                <strong className="text-[26px] font-medium text-[#292326]">₹1,28,450</strong>
                <span className="text-xs text-[#a89a92] line-through">₹1,42,722</span>
                <span className="text-xs font-medium text-[#660033]">10% OFF</span>
              </div>
              <p className="mt-1! text-[10px] text-[#a99c93]">Preview product, price and reviews are illustrative.</p>

              <div className="mt-6 grid grid-cols-3 gap-3 border-y border-[#e9ded5] py-5 text-xs">
                <div><span className="mb-2 block text-[9px] text-[#b3a59b]">Metal</span>22KT Yellow Gold</div>
                <div><span className="mb-2 block text-[9px] text-[#b3a59b]">Purity</span>916 BIS Hallmarked</div>
                <div><span className="mb-2 block text-[9px] text-[#b3a59b]">Net weight</span>18.45 g (approx.)</div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 text-xs font-medium">
                <span>Choose length</span>
                <button type="button" onClick={() => setMessage("The size guide is not connected yet.")} className="text-[#660033] underline underline-offset-4">Size guide</button>
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                {[16, 18, 20].map((option) => (
                  <button key={option} type="button" aria-pressed={length === option} onClick={() => setLength(option)} className={`min-w-[94px] rounded-sm border px-4 py-3 text-xs! ${length === option ? "border-[#660033] bg-[#660033] text-white" : "border-[#e8dcd3] bg-transparent text-[#665853]"}`}>{option} inches</button>
                ))}
              </div>
              <div className="mt-6 text-xs font-medium">Metal colour</div>
              <div className="mt-3 flex items-center gap-2 text-xs"><span className="h-7 w-7 rounded-full border border-[#94755b] bg-[#b58c64]" aria-hidden="true" />Yellow Gold</div>
              <p className="mt-4! text-[10px] text-[#aa9b90]">Made to order in 22KT · Adjustable chain</p>

              <div className="mt-6 flex gap-3">
                <div className="flex items-center rounded-sm border border-[#e7dbd1]" aria-label="Quantity">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="px-4 py-3 text-[#660033]">−</button>
                  <span className="min-w-5 text-center text-xs" aria-live="polite">{quantity}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)} className="px-4 py-3 text-[#660033]">+</button>
                </div>
                <button type="button" onClick={() => setMessage("The shopping bag is not connected yet.")} className="min-h-12 flex-1 rounded-sm border border-[#660033] px-4 text-xs! text-[#660033] hover:bg-[#660033]/5">Add to Cart</button>
              </div>
              <div className="mt-3 flex gap-3">
                <button type="button" onClick={() => setMessage("Checkout is not connected yet.")} className="min-h-12 flex-1 rounded-sm bg-[#660033] px-4 text-xs! text-white hover:bg-[#810e49]">Buy Now</button>
                <button type="button" aria-label="Add to wishlist" onClick={() => setMessage("Wishlist is not connected yet.")} className="grid w-12 place-items-center rounded-sm border border-[#660033] text-[#660033]"><svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.3" aria-hidden="true"><path d="M20 5.5a5 5 0 0 0-7 0l-1 1-1-1a5 5 0 0 0-7 7L12 20l8-7.5a5 5 0 0 0 0-7Z" /></svg></button>
              </div>
              <form onSubmit={checkDelivery} className="mt-7 border-t border-[#e9ded5] pt-5">
                <label htmlFor="product-pin" className="block text-xs font-medium">Delivery &amp; availability</label>
                <div className="mt-3 flex rounded-sm border border-[#e8dcd3]">
                  <input id="product-pin" value={pinCode} onChange={(event) => setPinCode(event.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" pattern="[0-9]{6}" required placeholder="Enter 6-digit PIN code" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-xs! outline-none focus-visible:outline-2 focus-visible:outline-[#660033]" />
                  <button type="submit" className="px-4 text-xs! text-[#660033]">Check</button>
                </div>
                <p className="mt-3! text-[10px] text-[#a79990]">Delivery options will be confirmed when the service is connected.</p>
              </form>
              {message && message !== "Customer story videos are not connected yet." && message !== "Product details are not connected yet." && <p role="status" className="mt-4! text-xs text-[#660033]">{message}</p>}
            </div>
          </section>

          <section className="mt-14 border-t border-[#e9ded5] pt-8 sm:mt-20">
            <div className="flex flex-wrap gap-x-8 gap-y-3 border-b border-[#e9ded5]">
              {tabs.map((tab) => <button key={tab} type="button" aria-pressed={activeTab === tab} onClick={() => setActiveTab(tab)} className={`border-b-2 pb-3 text-xs! ${activeTab === tab ? "border-[#660033] text-[#660033]" : "border-transparent text-[#8d7c74]"}`}>{tab}</button>)}
            </div>
            {activeTab === tabs[0] ? (
              <div className="grid gap-10 py-12 md:grid-cols-2 md:gap-[10%]">
                <div>
                  <h2 className="font-['Cormorant_Garamond',serif] text-[38px] leading-[1.05] font-medium text-[#660033]">A little Rajasthan.<br />Forever yours.</h2>
                  <p className="mt-5! max-w-xl text-xs leading-6">Inspired by the graceful curves of palace jharokhas, this necklace brings the artistry of traditional Kundan work to a modern heirloom. Every floral motif is shaped by hand, finished with luminous stones and a delicate pearl fringe.</p>
                  <h3 className="mt-12! font-['Cormorant_Garamond',serif] text-2xl font-medium text-[#660033]">Crafted with care. Kept with love.</h3>
                  <p className="mt-2! max-w-xl text-xs leading-6 text-[#a3948b]">Store separately in its pouch. Avoid perfume, water and chemicals. Wipe gently with a soft, dry cloth after every wear.</p>
                </div>
                <div>
                  <h2 className="font-['Cormorant_Garamond',serif] text-[32px] font-medium text-[#660033]">The finer details</h2>
                  <dl className="mt-4 text-xs">
                    {details.map(([label, value]) => <div key={label} className="grid grid-cols-2 gap-3 border-b border-[#e9ded5] py-4"><dt className="text-[#a3948b]">{label}</dt><dd>{label === "Length selected" ? `${length} inches / adjustable` : value}</dd></div>)}
                  </dl>
                </div>
              </div>
            ) : activeTab === tabs[1] ? (
              <p className="py-12 text-sm text-[#766861]">Return policy details are not available yet.</p>
            ) : (
              <p className="py-12 text-sm leading-7 text-[#766861]">Store separately in its pouch. Avoid perfume, water and chemicals. Wipe gently with a soft, dry cloth after every wear.</p>
            )}
          </section>

          <section className="py-12 sm:py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div><span className="text-[9px] font-medium tracking-[0.16em] text-[#a17c55]">CUSTOMER REVIEW</span><h2 className="mt-2! font-['Cormorant_Garamond',serif] text-[34px] font-medium">Story that make us smile</h2></div>
              <p className="max-w-sm text-xs leading-5 text-[#a3948b]">Hear from our happy customers and discover the love and memories experienced with their Shridarshan pieces.</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {stories.map((_, index) => {
                const image = stories[(storyStart + index) % stories.length];
                return <button key={image} type="button" aria-label={`Play customer story ${image - 4}`} onClick={() => setMessage("Customer story videos are not connected yet.")} className="relative overflow-hidden rounded-sm"><img src={photo(image)} alt="" className="aspect-[3/4] w-full object-cover" /><span aria-hidden="true" className="absolute inset-0 grid place-items-center text-2xl text-white drop-shadow-md">▷</span></button>;
              })}
            </div>
            <div className="mt-5 flex justify-end gap-6 text-xl text-[#660033]">
              <button type="button" aria-label="Previous stories" onClick={() => setStoryStart((value) => (value + stories.length - 1) % stories.length)}><Arrow direction="left" /></button>
              <button type="button" aria-label="Next stories" onClick={() => setStoryStart((value) => (value + 1) % stories.length)}><Arrow /></button>
            </div>
            {message === "Customer story videos are not connected yet." && <p role="status" className="mt-3! text-xs text-[#660033]">{message}</p>}
          </section>
        </div>

        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto w-[88%] max-w-[1680px]">
            <span className="text-[9px] font-medium tracking-[0.16em] text-[#a17c55]">SIMILAR PRODUCT</span>
            <h2 className="mt-2! font-['Cormorant_Garamond',serif] text-[34px] font-medium">You may also love</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-5">
              {recommendations.map((image) => (
                <article key={image} className="min-w-0">
                  <img src={photo(image)} alt="Jewellery design preview" className="aspect-[4/5] w-full object-cover" />
                  <span className="mt-3 block text-[9px] text-[#b4a39a]">JEWELLERY</span>
                  <h3 className="mt-1! font-['Poppins',sans-serif]! text-xs font-medium">Heritage Emerald Necklace</h3>
                  <span className="mt-1 block text-[10px] text-[#b4a39a]">22k gold</span>
                  <div className="mt-3 flex items-end justify-between gap-2 border-t border-[#efe5df] pt-3 text-[#660033]"><div><span className="block text-[9px] text-[#b4a39a]">PRICE</span><strong className="text-xs">₹ 1,85,000</strong></div><button type="button" onClick={() => setMessage("Product details are not connected yet.")} className="text-[10px]!">Details ↗</button></div>
                </article>
              ))}
            </div>
            {message === "Product details are not connected yet." && <p role="status" className="mt-4! text-xs text-[#660033]">{message}</p>}
            <p className="mt-6! text-[10px] text-[#a3948b]">Product names and prices are illustrative previews.</p>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}
