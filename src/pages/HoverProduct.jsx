import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import front from "../assets/product-detail/image-1.webp";
import muse from "../assets/product-detail/image-2.webp";
import craft from "../assets/product-detail/image-3.webp";
import bridal from "../assets/product-detail/image-4.webp";

const gallery = [
  { image: front, label: "Front view", alt: "Jharokha Kundan gold necklace" },
  { image: muse, label: "On the muse", alt: "Model wearing traditional gold jewellery" },
  { image: craft, label: "Craft detail", alt: "Artisan working on a Kundan necklace" },
  { image: bridal, label: "Bridal styling", alt: "Bridal jewellery styling" },
];

export default function HoverProduct() {
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  function selectImage(index) {
    setSelected(index);
    setZoomed(false);
  }

  return (
    <MainLayout>
      <main className="bg-[#fdf9f3] font-['Poppins',sans-serif] text-[#292326]">
        <section aria-label="Product quick view" className="mx-auto grid w-[90%] max-w-[1740px] gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_0.95fr] lg:items-start lg:gap-[5%] lg:py-[70px]">
          <div className="min-w-0">
            <button type="button" onClick={() => setZoomed((value) => !value)} aria-label={`${zoomed ? "Zoom out of" : "Zoom in on"} ${gallery[selected].label}`} aria-pressed={zoomed} className="block w-full overflow-hidden bg-[#eee4d9] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660033]">
              <img src={gallery[selected].image} alt={gallery[selected].alt} className={`aspect-square w-full object-cover transition-transform duration-300 ${zoomed ? "scale-150" : "scale-100"}`} />
            </button>
            <p className="mt-4! text-[10px] text-[#a99c93]">{zoomed ? "Click to zoom out" : "Click to zoom"} &nbsp;·&nbsp; Handcrafted details, up close</p>
          </div>

          <div className="min-w-0 lg:pt-8">
            <span className="text-[9px] font-medium tracking-[0.12em] text-[#660033]">THE JHAROKHA COLLECTION</span>
            <h1 className="mt-4! font-['Cormorant_Garamond',serif] text-[42px] leading-[1.05] font-medium text-[#660033] sm:text-[56px] lg:text-[64px]">Jharokha Kundan<br />Gold Necklace</h1>
            <p className="mt-7! text-[10px] text-[#a99c93]">Product ID: SD-GN-1024</p>
            <p className="mt-4! text-xs text-[#660033]"><span aria-label="5 stars">★★★★★</span> &nbsp;4.9 | 128 reviews</p>
            <div className="mt-7 flex flex-wrap items-baseline gap-4 sm:gap-6">
              <strong className="text-[26px] font-medium sm:text-[30px]">₹1,28,450</strong>
              <span className="text-xs text-[#a89a92] line-through">₹1,42,722</span>
              <span className="text-xs font-medium text-[#660033]">10% OFF</span>
            </div>
            <p className="mt-2! text-[10px] text-[#a99c93]">Inclusive of all taxes. Preview product, price and reviews are illustrative.</p>

            <div aria-label="Product images" className="mt-6 grid grid-cols-4 gap-2 border-t border-[#e9ded5] pt-8 sm:gap-4">
              {gallery.map((item, index) => (
                <button key={item.label} type="button" aria-label={`View ${item.label}`} aria-pressed={selected === index} onClick={() => selectImage(index)} onMouseEnter={() => selectImage(index)} className="min-w-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660033]">
                  <img src={item.image} alt="" className={`aspect-square w-full border-2 object-cover ${selected === index ? "border-[#660033]" : "border-transparent"}`} />
                  <span className="mt-2 block text-[9px] text-[#a99c93]">{item.label}</span>
                </button>
              ))}
            </div>

            <a href="#product-detail" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-[#660033] px-10 text-xs text-white! transition-colors hover:bg-[#810e49]">Explore More &nbsp; ↗</a>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}
