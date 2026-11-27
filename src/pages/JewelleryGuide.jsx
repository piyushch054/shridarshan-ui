import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import OurPromise from "../components/OurPromise";
import hero from "../assets/jewellery-guide/image-2.png";
import gold from "../assets/jewellery-guide/image-3.jpg";
import gemstones from "../assets/jewellery-guide/image-4.jpg";
import ring from "../assets/jewellery-guide/image-5.jpg";
import gift from "../assets/jewellery-guide/image-6.jpg";

const topics = [
  { title: "Gold & Purity", text: "Know hallmarking, karats and the details behind a gold purchase.", target: "guide-gold", icon: "Au" },
  { title: "Gemstones & Diamonds", text: "Understand stone characteristics, treatments, certificates and care.", target: "guide-gemstones", icon: "◇" },
  { title: "Care & Storage", text: "Simple habits to help protect shine, settings and delicate finishes.", target: "guide-care", icon: "♡" },
  { title: "Ring Size", text: "Get practical measuring tips and what to do between sizes.", target: "guide-sizing", icon: "○" },
  { title: "Buying Checklist", text: "Questions and documents to check and details to compare.", target: "guide-checklist", icon: "✓" },
  { title: "Gifting Guide", text: "Choose a thoughtful gift based on style, occasion and personality.", target: "guide-gifting", icon: "♧" },
];

const care = [
  ["Wear last", "Put jewellery on after lotions, perfume and hairspray. Remove it before exercise or swimming."],
  ["Clean gently", "Wipe with a soft, dry cloth after wearing. Ask a jeweller before using any cleaning solution."],
  ["Store separately", "Keep pieces in individual soft pouches or compartments to reduce scratches and tangling."],
  ["Check settings", "Inspect clasps and stones regularly. Have loose settings checked by a qualified jeweller."],
];

const eyebrow = "text-[9px] font-medium tracking-[0.14em] text-[#a17c55]";
const heading = "mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-[1.05] font-medium sm:text-[42px]";
const body = "text-xs leading-6 text-[#6e6460] sm:text-[13px]";

export default function JewelleryGuide() {
  const [checklistOpen, setChecklistOpen] = useState(false);

  function exploreTopic(target) {
    if (target === "guide-checklist") {
      setChecklistOpen((open) => !open);
      return;
    }
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <MainLayout>
      <main className="font-['Poppins',sans-serif] text-[#292326]">
        <nav aria-label="Breadcrumb" className="mx-auto w-[88%] max-w-[1152px] py-6 text-[10px] text-[#9c9089] lg:w-[75%]">
          <a href="#home">Home</a><span className="mx-2">/</span><span>Jewellery Guide</span>
        </nav>

        <section className="relative flex min-h-[300px] items-center bg-[#220606] bg-cover bg-[65%_center] text-white sm:min-h-[360px] lg:min-h-[440px] lg:bg-center" style={{ backgroundImage: `url(${hero})` }}>
          <div className="absolute inset-0 bg-gradient-to-r from-[#220606]/80 via-[#220606]/30 to-transparent lg:from-transparent lg:via-transparent" aria-hidden="true" />
          <div className="relative mx-auto w-[88%] max-w-[1152px] py-12 lg:w-[75%]">
            <span className="text-[9px] font-medium tracking-[0.16em] text-[#ddc5af]">A LITTLE KNOWLEDGE. A BEAUTIFUL CHOICE.</span>
            <h1 className="mt-4! font-['Cormorant_Garamond',serif] text-[48px] leading-none font-medium sm:text-[68px] lg:text-[78px]">Jewellery Guide</h1>
            <p className="mt-5! max-w-[400px] text-xs leading-6 text-[#f3e7df]">Everything you need to know about choosing, wearing and caring for your jewellery.</p>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto w-[88%] max-w-[1152px] lg:w-[75%]">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div><span className={eyebrow}>JEWELLERY GUIDE</span><h2 className={heading}>Tradition, Trust &amp; Tomorrow</h2></div>
              <p className={`${body} max-w-[390px]`}>Rooted in timeless traditions, built on trust and inspired by tomorrow, we bring heritage craftsmanship and modern elegance together to create jewellery for every generation.</p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {topics.map((topic) => (
                <button key={topic.title} type="button" onClick={() => exploreTopic(topic.target)} aria-expanded={topic.target === "guide-checklist" ? checklistOpen : undefined} aria-controls={topic.target === "guide-checklist" ? "guide-checklist" : undefined} className="min-h-[170px] border border-[#eee4da] bg-[#fcf8f2] p-5 text-left hover:border-[#c5aa91] focus-visible:outline-2 focus-visible:outline-[#660033]">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-[#e7d8ca] font-['Cormorant_Garamond',serif]! text-sm! text-[#a17c55]" aria-hidden="true">{topic.icon}</span>
                  <span className="mt-3 block font-['Cormorant_Garamond',serif]! text-[23px]! leading-tight italic">{topic.title}</span>
                  <span className="mt-2 block text-[10px]! leading-5 text-[#91847d]">{topic.text}</span>
                  <span className="mt-3 block text-[9px]! tracking-[0.1em] text-[#a17c55]">EXPLORE TOPIC →</span>
                </button>
              ))}
            </div>
            {checklistOpen && (
              <div id="guide-checklist" className="mt-4 border border-[#eee4da] bg-[#fcf8f2] p-6">
                <h3 className="font-['Cormorant_Garamond',serif] text-[26px] font-medium">Buying Checklist</h3>
                <ul className={`mt-3 list-disc space-y-1 pl-5 ${body}`}>
                  <li>Check the metal purity and applicable hallmarks.</li>
                  <li>Ask for stone details, treatments and any available grading reports.</li>
                  <li>Review the itemised price, making charges, taxes and return policy.</li>
                  <li>Keep the invoice and any certificates for future reference.</li>
                </ul>
              </div>
            )}
          </div>
        </section>

        <section id="guide-gold" className="scroll-mt-5 bg-[#fcf8f2] py-14 sm:py-20">
          <div className="mx-auto grid w-[88%] max-w-[1152px] items-center gap-8 md:grid-cols-2 md:gap-[7%] lg:w-[75%]">
            <img src={gold} alt="Gold bars" className="aspect-[1.65] w-full object-cover" />
            <div>
              <span className={eyebrow}>01 / GOLD ESSENTIALS</span>
              <h2 className={heading}>Understanding Gold Purity</h2>
              <p className={`mt-4! ${body}`}>Karat (often written as K) indicates the proportion of gold in an alloy. Pure gold is soft, so jewellery is often made by combining gold with other metals to change its strength, colour and workability.</p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[["24k", "Nearly pure gold"], ["22k", "Approximately 91.6% gold"], ["18k", "75% gold"]].map(([value, detail]) => <div key={value}><span className="font-['Cormorant_Garamond',serif] text-[26px] text-[#a17c55]">{value}</span><span className="mt-1 block text-[10px] leading-4 text-[#a3958b]">{detail}</span></div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="guide-gemstones" className="scroll-mt-5 bg-white py-14 sm:py-20">
          <div className="mx-auto grid w-[88%] max-w-[1152px] items-center gap-8 md:grid-cols-2 md:gap-[7%] lg:w-[75%]">
            <div>
              <span className={eyebrow}>02 / STONE GUIDE</span>
              <h2 className={heading}>Gemstones &amp; diamonds</h2>
              <p className={`mt-4! ${body}`}>A gemstone’s appearance is only one part of its story. Colour, cut, clarity, durability, treatments and origin disclosures may all affect what you are buying.</p>
              <ul className={`mt-3 list-disc space-y-1 pl-5 ${body}`}>
                <li>Ask whether the stone is natural, laboratory-grown, imitation or treated.</li>
                <li>For diamonds, ask which grading report or certificate is supplied, if any.</li>
                <li>Check that the setting protects the stone and suits how you will wear it.</li>
                <li>Ask about cleaning restrictions; some stones do not suit ultrasonic or chemical cleaning.</li>
                <li>Keep certificates, invoices and product details together for future reference.</li>
              </ul>
            </div>
            <img src={gemstones} alt="A collection of colourful polished gemstones" className="aspect-[1.65] w-full object-cover" />
          </div>
        </section>

        <section id="guide-care" className="scroll-mt-5 bg-[#fcf8f2] py-14 sm:py-20">
          <div className="mx-auto w-[88%] max-w-[1152px] lg:w-[75%]">
            <span className={eyebrow}>03 / THE PERFECT WAY TO LOVE</span>
            <h2 className={heading}>Jewellery care &amp; storage</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {care.map(([title, description], index) => (
                <article key={title} className="min-h-[170px] border border-[#eee4da] bg-white p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-[#e7d8ca] font-['Cormorant_Garamond',serif] text-sm text-[#a17c55]">0{index + 1}</span>
                  <h3 className="mt-3! font-['Cormorant_Garamond',serif] text-[22px] leading-tight italic">{title}</h3>
                  <p className="mt-2! text-[10px] leading-5 text-[#91847d]">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="guide-sizing" className="scroll-mt-5 bg-white py-14 sm:py-20">
          <div className="mx-auto grid w-[88%] max-w-[1152px] items-center gap-8 md:grid-cols-2 md:gap-[7%] lg:w-[75%]">
            <img src={ring} alt="Jeweller working on a ring" className="aspect-[1.65] w-full object-cover" />
            <div>
              <span className={eyebrow}>04 / THE PERFECT FIT</span>
              <h2 className={heading}>Ring sizing made simpler</h2>
              <p className={`mt-4! ${body}`}>A ring should feel secure without pinching. It should pass over your knuckle with gentle resistance and sit comfortably once in place. Hands can change size throughout the day and with temperature.</p>
              <ul className={`mt-3 list-disc space-y-1 pl-5 ${body}`}>
                <li>Measure when your hands are at a comfortable room temperature.</li>
                <li>Measure more than once, and check which sizing system is used.</li>
                <li>Remember that wide bands may feel tighter than narrow bands.</li>
                <li>If you are between sizes, consult a jeweller and ask about resizing before purchase.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="guide-gifting" className="scroll-mt-5 bg-white pb-14 sm:pb-20">
          <div className="mx-auto grid w-[88%] max-w-[1152px] items-center gap-8 md:grid-cols-2 md:gap-[7%] lg:w-[75%]">
            <div>
              <span className={eyebrow}>05 / THOUGHTFUL GIFTING</span>
              <h2 className={heading}>Choose a gift they will love.</h2>
              <p className={`mt-4! ${body}`}>A thoughtful jewellery gift reflects the person receiving it. Begin with their everyday style and the occasion, then consider practicality and care.</p>
              <ul className={`mt-3 list-disc space-y-1 pl-5 ${body}`}>
                <li>Everyday: look for comfortable pieces that are easy to wear.</li>
                <li>Milestones: choose a design with special meaning.</li>
                <li>Weddings and celebrations: consider pieces that suit the occasion.</li>
                <li>Not sure? Choose an adjustable design or check the exchange policy.</li>
              </ul>
            </div>
            <img src={gift} alt="A wrapped gift held in two hands" className="aspect-[1.65] w-full object-cover" />
          </div>
        </section>
        <OurPromise />
      </main>
    </MainLayout>
  );
}
