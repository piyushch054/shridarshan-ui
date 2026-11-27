import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import OurPromise from "../components/OurPromise";
import hero from "../assets/services/image-2.png";
import support from "../assets/services/image-9.jpg";

const contactCards = [
  { title: "Visit Our Showroom", description: "We would love to welcome you. Please confirm the showroom address and visiting hours before your visit.", detail: "Jaipur, Rajasthan" },
  { title: "Call Us", description: "Speak with our team about products, orders or services.", detail: "Phone number not available yet" },
  { title: "Email Us", description: "Get in touch with your questions and enquiries.", detail: "Email address not available yet" },
];

const fieldClass = "mt-2 block h-11 w-full rounded-sm border border-[#e9ded5] bg-white px-3 text-xs! text-[#504743] outline-none focus:border-[#660033]";
const labelClass = "block text-[10px] font-medium text-[#403734]";

export default function ContactUs() {
  const [message, setMessage] = useState("");

  function submitEnquiry(event) {
    event.preventDefault();
    setMessage("Enquiries are not connected yet. Your message has not been sent.");
  }

  return (
    <MainLayout>
      <main className="font-['Poppins',sans-serif] text-[#292326]">
        <nav aria-label="Breadcrumb" className="mx-auto w-[88%] max-w-[1152px] py-6 text-[10px] text-[#9c9089] lg:w-[75%]">
          <a href="#home">Home</a><span className="mx-2">/</span><span>Contact Us</span>
        </nav>

        <section className="relative flex min-h-[300px] items-center bg-[#220606] bg-cover bg-[65%_center] text-white sm:min-h-[360px] lg:min-h-[440px] lg:bg-center" style={{ backgroundImage: `url(${hero})` }}>
          <div className="absolute inset-0 bg-gradient-to-r from-[#220606]/80 via-[#220606]/30 to-transparent lg:from-transparent lg:via-transparent" aria-hidden="true" />
          <div className="relative mx-auto w-[88%] max-w-[1152px] py-12 lg:w-[75%]">
            <span className="text-[9px] font-medium tracking-[0.16em] text-[#ddc5af]">— &nbsp;GET IN TOUCH</span>
            <h1 className="mt-4! font-['Cormorant_Garamond',serif] text-[48px] leading-none font-medium sm:text-[68px] lg:text-[78px]">We’re Here for You</h1>
            <p className="mt-5! max-w-[400px] text-xs leading-6 text-[#f3e7df]">Get in touch with our team. We’re happy to help.</p>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto w-[88%] max-w-[1152px] lg:w-[75%]">
            <div className="grid gap-4 md:grid-cols-3">
              {contactCards.map((card) => (
                <article key={card.title} className="border border-[#eee4da] bg-[#fcf8f2] p-6">
                  <h2 className="font-['Cormorant_Garamond',serif] text-[26px] leading-tight font-medium">{card.title}</h2>
                  <p className="mt-2! text-[10px] leading-5 text-[#93867e]">{card.description}</p>
                  <p className="mt-3! text-[10px] font-medium text-[#660033]">{card.detail}</p>
                </article>
              ))}
            </div>

            <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2">
              <img src={support} alt="Customer support team" className="h-full min-h-[280px] w-full object-cover" />
              <form onSubmit={submitEnquiry} className="border border-[#eee4da] bg-[#fcf8f2] p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className={labelClass}>Full Name<input name="name" autoComplete="name" required className={fieldClass} /></label>
                  <label className={labelClass}>Email Address<input name="email" type="email" autoComplete="email" required className={fieldClass} /></label>
                  <label className={labelClass}>Phone Number<input name="phone" type="tel" autoComplete="tel" required className={fieldClass} /></label>
                  <label className={labelClass}>Enquiry Type
                    <select name="enquiryType" defaultValue="Product Enquiry" className={fieldClass}>
                      <option>Product Enquiry</option>
                      <option>Order Enquiry</option>
                      <option>Service Enquiry</option>
                      <option>Other Enquiry</option>
                    </select>
                  </label>
                  <label className={labelClass}>Order Number (optional)<input name="orderNumber" className={fieldClass} /></label>
                  <label className={labelClass}>Subject<input name="subject" required className={fieldClass} /></label>
                </div>
                <label className={`${labelClass} mt-5`}>Message<textarea name="message" rows="4" required className="mt-2 block w-full resize-y rounded-sm border border-[#e9ded5] bg-white p-3 text-xs text-[#504743] outline-none focus:border-[#660033]" /></label>
                <p className="mt-5! text-[10px] leading-5 text-[#a1938a]">Enquiry preview only. No message is sent.</p>
                <button type="submit" className="mt-4 min-h-11 w-full rounded-md bg-[#660033] px-4 text-[10px]! tracking-[0.1em] text-white hover:bg-[#810e49]">SEND MESSAGE &nbsp; →</button>
                {message && <p role="status" className="mt-4! text-xs leading-5 text-[#660033]">{message}</p>}
              </form>
            </div>
          </div>
        </section>
        <OurPromise />
      </main>
    </MainLayout>
  );
}
