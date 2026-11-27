import { useRef, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import OurPromise from "../components/OurPromise";
import hero from "../assets/services/image-2.png";
import customDesign from "../assets/services/image-3.png";
import personalisation from "../assets/services/image-4.png";
import consultation from "../assets/services/image-5.png";
import bridal from "../assets/services/image-6.png";
import repair from "../assets/services/image-7.png";
import packaging from "../assets/services/image-8.png";
import support from "../assets/services/image-9.jpg";

const services = [
  { title: "Custom Jewellery Design", description: "Turn a personal idea into a design made for your story.", image: customDesign, alt: "A jewellery design being sketched beside a necklace" },
  { title: "Jewellery Consultation", description: "Explore proportions, materials and the details that matter to you.", image: consultation, alt: "A traditional necklace and earrings" },
  { title: "Repair & Maintenance", description: "Ask about assessment and care for an existing piece.", image: repair, alt: "A pair of ornate gold bangles" },
  { title: "Personalisation & Engraving", description: "Discuss meaningful details to make a piece your own.", image: personalisation, alt: "A green gemstone ring" },
  { title: "Bridal Consultation", description: "Explore jewellery choices for your celebrations.", image: bridal, alt: "A traditional bridal necklace" },
  { title: "Gift Packaging", description: "Explore a thoughtful presentation for a special gift.", image: packaging, alt: "A pendant necklace" },
];

const steps = [
  ["Share Your Idea", "Tell us your vision, inspiration and preferences for a piece or service."],
  ["Design & Consultation", "Discuss your ideas, materials and the details that matter to you."],
  ["Crafting Process", "Explore how your design can be brought to life with care and attention."],
  ["Final Delivery", "Discuss the finishing details and delivery options for your piece."],
];

const fieldClass = "mt-2 block h-11 w-full rounded-sm border border-[#e9ded5] bg-white px-3 text-xs! text-[#504743] outline-none focus:border-[#660033]";
const labelClass = "block text-[10px] font-medium text-[#403734]";

export default function Services() {
  const [service, setService] = useState(services[0].title);
  const [message, setMessage] = useState("");
  const formRef = useRef(null);

  function enquire(title) {
    setService(title);
    setMessage("");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function submitAppointment(event) {
    event.preventDefault();
    setMessage("Appointment requests are not connected yet. No booking has been sent or confirmed.");
  }

  return (
    <MainLayout>
      <main className="font-['Poppins',sans-serif] text-[#292326]">
        <nav aria-label="Breadcrumb" className="mx-auto w-[88%] max-w-[1152px] py-6 text-[10px] text-[#9c9089] lg:w-[75%]">
          <a href="#home">Home</a><span className="mx-2">/</span><span>Our Services</span>
        </nav>

        <section className="relative flex min-h-[300px] items-center bg-[#220606] bg-cover bg-[65%_center] text-white sm:min-h-[360px] lg:min-h-[440px] lg:bg-center" style={{ backgroundImage: `url(${hero})` }}>
          <div className="absolute inset-0 bg-gradient-to-r from-[#220606]/80 via-[#220606]/30 to-transparent lg:from-transparent lg:via-transparent" aria-hidden="true" />
          <div className="relative mx-auto w-[88%] max-w-[1152px] py-12 lg:w-[75%]">
            <span className="text-[9px] font-medium tracking-[0.16em] text-[#ddc5af]">— &nbsp;CRAFTED AROUND YOU</span>
            <h1 className="mt-4! font-['Cormorant_Garamond',serif] text-[48px] leading-none font-medium sm:text-[68px] lg:text-[78px]">Our Services</h1>
            <p className="mt-5! max-w-[400px] text-xs leading-6 text-[#f3e7df]">Personalised care for your precious moments. Explore consultation, customisation and jewellery care.</p>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto w-[88%] max-w-[1152px] lg:w-[75%]">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <span className="text-[9px] font-medium tracking-[0.14em] text-[#a17c55]">BEYOND JEWELLERY</span>
                <h2 className="mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-[1.05] font-medium sm:text-[42px]">A Seamless Jewellery Experience</h2>
              </div>
              <p className="max-w-[390px] text-xs leading-6 text-[#9b8d85]">From personalised assistance to thoughtful care, explore the services that can make your jewellery journey more simple and memorable.</p>
            </div>
            <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((item) => (
                <article key={item.title} className="min-w-0">
                  <img src={item.image} alt={item.alt} className="aspect-square w-full object-cover [border-radius:40%_40%_0_0/30%_30%_0_0]" />
                  <h3 className="mt-4! font-['Cormorant_Garamond',serif] text-[25px] leading-tight font-medium text-[#660033]">{item.title}</h3>
                  <p className="mt-1! max-w-[300px] text-[10px] leading-5 text-[#a1938a]">{item.description}</p>
                  <button type="button" onClick={() => enquire(item.title)} className="mt-3 min-h-9 text-left text-[10px]! text-[#660033] hover:underline">Enquire about this service →</button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#fcf8f2] py-14 sm:py-20">
          <div className="mx-auto w-[88%] max-w-[1152px] lg:w-[75%]">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <span className="text-[9px] font-medium tracking-[0.14em] text-[#a17c55]">FROM IDEA TO CREATION</span>
                <h2 className="mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-[1.05] font-medium sm:text-[42px]">How It Works</h2>
              </div>
              <p className="max-w-[390px] text-xs leading-6 text-[#9b8d85]">From understanding your ideas to exploring the final details, every step is designed around your preferences. Service and delivery details are subject to confirmation.</p>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {steps.map(([title, description], index) => (
                <article key={title} className="relative">
                  <div className="font-['Cormorant_Garamond',serif] text-[18px] tracking-[0.08em] text-[#a17c55]">STEP &nbsp; 0{index + 1}</div>
                  <h3 className="mt-3! font-['Poppins',sans-serif]! text-xs! font-medium">{title}</h3>
                  <p className="mt-2! max-w-[210px] text-[10px] leading-5 text-[#a1938a]">{description}</p>
                  {index < steps.length - 1 && <span aria-hidden="true" className="absolute top-8 right-1 hidden font-['Cormorant_Garamond',serif] text-[28px] text-[#660033] lg:block">⟶</span>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section ref={formRef} aria-label="Appointment request preview" className="scroll-mt-5 bg-white py-14 sm:py-20">
          <div className="mx-auto grid w-[88%] max-w-[1152px] gap-5 md:grid-cols-2 lg:w-[75%]">
            <img src={support} alt="Customer support team" className="h-full min-h-[280px] w-full object-cover" />
            <form onSubmit={submitAppointment} className="border border-[#eee4da] bg-[#fcf8f2] p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>Full Name<input name="name" autoComplete="name" required className={fieldClass} /></label>
                <label className={labelClass}>Email Address<input name="email" type="email" autoComplete="email" required className={fieldClass} /></label>
                <label className={labelClass}>Phone Number<input name="phone" type="tel" autoComplete="tel" required className={fieldClass} /></label>
                <label className={labelClass}>Service Type
                  <select name="service" value={service} onChange={(event) => { setService(event.target.value); setMessage(""); }} className={fieldClass}>
                    {services.map((item) => <option key={item.title} value={item.title}>{item.title}</option>)}
                  </select>
                </label>
                <label className={labelClass}>Preferred Date<input name="date" type="date" required className={fieldClass} /></label>
                <label className={labelClass}>Preferred Time
                  <select name="time" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>Select a time preference</option>
                    <option value="morning">Morning</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="evening">Evening</option>
                  </select>
                </label>
              </div>
              <label className={`${labelClass} mt-5`}>Budget Range (optional)<input name="budget" placeholder="Prefer to discuss" className={fieldClass} /></label>
              <label className={`${labelClass} mt-5`}>Message<textarea name="message" rows="4" className="mt-2 block w-full resize-y rounded-sm border border-[#e9ded5] bg-white p-3 text-xs text-[#504743] outline-none focus:border-[#660033]" /></label>
              <p className="mt-5! text-[10px] leading-5 text-[#a1938a]">Appointment preview only. No booking is sent; service availability requires store confirmation.</p>
              <button type="submit" className="mt-4 min-h-11 w-full rounded-md bg-[#660033] px-4 text-[10px]! tracking-[0.1em] text-white hover:bg-[#810e49]">BOOK APPOINTMENT &nbsp; →</button>
              {message && <p role="status" className="mt-4! text-xs leading-5 text-[#660033]">{message}</p>}
            </form>
          </div>
        </section>
        <OurPromise />
      </main>
    </MainLayout>
  );
}
