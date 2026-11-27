import { useRef, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import OurPromise from "../components/OurPromise";
import { CollectionGrid } from "./ProductCollection";
import hero from "../assets/services/image-2.png";
import corporateImage from "../assets/product-collection/hero.png";
import appointmentImage from "../assets/gift/image-9.jpg";

const faqs = [
  ["How do I find the right size?", "Check the sizing information for the piece you are interested in and ask the store for guidance before ordering."],
  ["Is every design shown hallmarked?", "Please confirm hallmarking and certification details with the store for the individual piece."],
  ["How should I care for my jewellery?", "Store pieces separately and ask the store for care guidance appropriate to their materials and gemstones."],
  ["How can I confirm availability?", "Please contact the store to confirm availability. The pieces shown here are illustrative previews."],
  ["What are your shipping and returns policies?", "Please ask the store for current shipping and return terms before making a purchase."],
  ["Can I arrange a showroom visit?", "Please contact the store to discuss a visit. The form on this page is a preview and does not send an appointment request."],
];

const labelClass = "block text-[10px] font-medium text-[#403734]";
const fieldClass = "mt-2 block h-11 w-full rounded-sm border border-[#e9ded5] bg-white px-3 text-xs! text-[#504743] outline-none focus:border-[#660033]";

export default function Gift() {
  const formRef = useRef(null);
  const [message, setMessage] = useState("");

  function submitAppointment(event) {
    event.preventDefault();
    setMessage("Appointment requests are not connected yet. No booking has been sent or confirmed.");
  }

  return (
    <MainLayout>
      <main className="font-['Poppins',sans-serif] text-[#292326]">
        <nav aria-label="Breadcrumb" className="mx-auto w-[88%] max-w-[1152px] py-6 text-[10px] text-[#9c9089] lg:w-[75%]">
          <a href="#home">Home</a><span className="mx-2">/</span><span>Gifting</span>
        </nav>

        <section className="relative flex min-h-[300px] items-center bg-[#220606] bg-cover bg-[65%_center] text-white sm:min-h-[360px] lg:min-h-[440px] lg:bg-center" style={{ backgroundImage: `url(${hero})` }}>
          <div className="absolute inset-0 bg-gradient-to-r from-[#220606]/80 via-[#220606]/30 to-transparent lg:from-transparent lg:via-transparent" aria-hidden="true" />
          <div className="relative mx-auto w-[88%] max-w-[1152px] py-12 lg:w-[75%]">
            <span className="text-[9px] font-medium tracking-[0.16em] text-[#ddc5af]">THE ART OF THOUGHTFUL GIFTING</span>
            <h1 className="mt-4! font-['Cormorant_Garamond',serif] text-[48px] leading-[0.95] font-medium sm:text-[68px] lg:text-[78px]">A little luxury.<br />A lasting memory.</h1>
            <p className="mt-5! max-w-[400px] text-xs leading-6 text-[#f3e7df]">Celebrate people, milestones and meaningful moments with gifts made to be treasured.</p>
          </div>
        </section>

        <div className="bg-[#fcf8f2]">
          <div className="mx-auto flex w-[90%] max-w-[1440px] flex-wrap items-end justify-between gap-5 pt-14 pb-8 sm:pt-20 lg:w-[75%]">
            <div>
              <span className="text-[9px] font-medium tracking-[0.14em] text-[#a17c55]">CURATED FOR EVERY OCCASION</span>
              <h2 className="mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-[1.05] font-medium sm:text-[42px]">New Gifts</h2>
            </div>
            <p className="max-w-[390px] text-xs leading-6 text-[#9b8d85]">Discover our newest arrivals, featuring elegant designs, timeless craftsmanship and fresh styles perfect for gifting or adding something special to your collection.</p>
          </div>
          <CollectionGrid gift />
        </div>

        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto grid w-[88%] max-w-[1152px] items-center gap-8 md:grid-cols-2 md:gap-14 lg:w-[75%]">
            <div>
              <span className="text-[9px] font-medium tracking-[0.14em] text-[#a17c55]">FOR YOUR TEAM &amp; BUSINESS</span>
              <h2 className="mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-[1.05] font-medium sm:text-[42px]">Thoughtful gifting.<br />Made for your business.</h2>
              <p className="mt-5! max-w-[480px] text-xs leading-6 text-[#9b8d85]">Celebrate special moments, recognise important achievements and express appreciation with thoughtfully selected jewellery. From welcoming new team members to honouring professional milestones, explore meaningful choices for every occasion.</p>
              <button type="button" onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })} className="mt-6 min-h-11 rounded-md bg-[#660033] px-6 text-[10px]! text-white hover:bg-[#810e49]">Explore Gifting &nbsp; →</button>
            </div>
            <img src={corporateImage} alt="Model wearing a traditional jewellery set" className="aspect-[3/2] w-full object-cover" />
          </div>
        </section>

        <section ref={formRef} aria-label="Gifting appointment preview" className="scroll-mt-5 bg-white pb-14 sm:pb-20">
          <div className="mx-auto grid w-[88%] max-w-[1152px] gap-5 md:grid-cols-2 lg:w-[75%]">
            <img src={appointmentImage} alt="Model wearing traditional jewellery" className="h-full min-h-[280px] w-full object-cover" />
            <form onSubmit={submitAppointment} className="border border-[#eee4da] bg-[#fcf8f2] p-6 sm:p-8">
              <h2 className="mb-5! font-['Cormorant_Garamond',serif] text-[25px] font-medium text-[#660033]">Let’s create your gifting story</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>Full Name / Company Name<input name="name" autoComplete="name" required className={fieldClass} /></label>
                <label className={labelClass}>Email Address<input name="email" type="email" autoComplete="email" required className={fieldClass} /></label>
                <label className={labelClass}>Phone Number<input name="phone" type="tel" autoComplete="tel" required className={fieldClass} /></label>
                <label className={labelClass}>Occasion
                  <select name="occasion" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>Select Occasion</option>
                    <option>Corporate Gifts</option><option>Wedding &amp; Return Gifts</option><option>Festive Gifting</option><option>Birthdays &amp; Anniversaries</option><option>Baby &amp; New Beginnings</option><option>Other</option>
                  </select>
                </label>
                <label className={labelClass}>Estimated quantity<input name="quantity" type="number" min="1" placeholder="e.g. 25" required className={fieldClass} /></label>
                <label className={labelClass}>Preferred Time
                  <select name="time" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>Select a time preference</option><option>Morning</option><option>Afternoon</option><option>Evening</option>
                  </select>
                </label>
                <label className={labelClass}>Preferred Date<input name="date" type="date" required className={fieldClass} /></label>
                <label className={labelClass}>Budget Range (optional)<input name="budget" placeholder="Prefer to discuss" className={fieldClass} /></label>
              </div>
              <label className={`${labelClass} mt-5`}>Message<textarea name="message" rows="4" className="mt-2 block w-full resize-y rounded-sm border border-[#e9ded5] bg-white p-3 text-xs text-[#504743] outline-none focus:border-[#660033]" /></label>
              <p className="mt-5! text-[10px] leading-5 text-[#a1938a]">Appointment preview only. No booking is sent; gifting options and availability require store confirmation.</p>
              <button type="submit" className="mt-4 min-h-11 w-full rounded-md bg-[#660033] px-4 text-[10px]! tracking-[0.1em] text-white hover:bg-[#810e49]">BOOK APPOINTMENT &nbsp; →</button>
              {message && <p role="status" className="mt-4! text-xs leading-5 text-[#660033]">{message}</p>}
            </form>
          </div>
        </section>

        <section className="bg-[#fcf8f2] py-14 sm:py-20">
          <div className="mx-auto w-[88%] max-w-[1152px] lg:w-[75%]">
            <h2 className="font-['Cormorant_Garamond',serif] text-[36px] leading-[1.05] font-medium sm:text-[42px]">Frequently Asked Questions</h2>
            <div className="mt-8">
              {faqs.map(([question, answer]) => (
                <details key={question} className="group border-b border-[#e8dcd3] py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-['Cormorant_Garamond',serif] text-[19px] text-[#660033] [&::-webkit-details-marker]:hidden">{question}<span aria-hidden="true" className="font-['Poppins',sans-serif] text-sm group-open:hidden">+</span><span aria-hidden="true" className="hidden font-['Poppins',sans-serif] text-sm group-open:inline">−</span></summary>
                  <p className="mt-3! max-w-[850px] text-xs leading-6 text-[#9b8d85]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <OurPromise />
      </main>
    </MainLayout>
  );
}
