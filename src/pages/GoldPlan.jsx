import { useRef } from "react";
import MainLayout from "../layouts/MainLayout";
import OurPromise from "../components/OurPromise";
import SavingsCalculator from "../components/SavingsCalculator";
import hero from "../assets/gold-plan/image-2.webp";
import story from "../assets/gold-plan/image-3.webp";
import necklaces from "../assets/gold-plan/image-4.webp";
import chokers from "../assets/gold-plan/image-5.webp";
import bangles from "../assets/gold-plan/image-6.webp";
import earrings from "../assets/gold-plan/image-7.webp";

const categories = [
  { title: "Necklaces & Rani Haars", description: "Multi-strand Polki, emerald drops & royal pendants", image: necklaces },
  { title: "Polki Chokers", description: "Collar statement chokers with South Sea pearl fringe", image: chokers },
  { title: "Kundan Kada & Bangles", description: "Articulated screw-cuffs with peacock Meenakari inner liners", image: bangles },
  { title: "Jhumka & Earrings", description: "Chandbalis, chandelier drops & Basra pearl bell trios", image: earrings },
];

const steps = [
  ["Explore", "Browse jewellery and consider a savings goal for an upcoming celebration."],
  ["Join", "Explore a possible monthly contribution for your goal."],
  ["Contribute", "Illustrate scheduled contributions at an assumed gold rate."],
  ["Track", "Review the estimated contributions in the calculator."],
  ["Redeem", "Contact the team to enquire about available options and terms."],
];

export default function GoldPlan() {
  const calculatorRef = useRef(null);

  return (
    <MainLayout>
      <main className="font-['Poppins',sans-serif] text-[#292326]">
        <nav aria-label="Breadcrumb" className="mx-auto w-[88%] max-w-[1440px] py-6 text-[10px] text-[#9c9089] lg:w-[75%]"><a href="#home">Home</a><span className="mx-2">/</span><span>Gold Plan</span></nav>

        <section className="relative flex min-h-[300px] items-center bg-[#22090a] bg-cover bg-center text-white sm:min-h-[380px] lg:min-h-[440px]" style={{ backgroundImage: `url(${hero})` }}>
          <div className="absolute inset-0 bg-black/15" aria-hidden="true" />
          <div className="relative mx-auto w-[88%] max-w-[1440px] py-12 lg:w-[75%]">
            <span className="text-[9px] font-medium tracking-[0.16em] text-[#f3e7dd]">— &nbsp; A TIMELESS WAY TO CELEBRATE EVERY TOMORROW</span>
            <h1 className="mt-5! max-w-[800px] font-['Cormorant_Garamond',serif] text-[44px] leading-[0.98] font-medium text-white sm:text-[64px] lg:text-[78px]">Every Dream Deserves a<br className="hidden sm:block" /> Golden Beginning.</h1>
            <p className="mt-5! max-w-[520px] text-xs leading-6 text-[#f1e7e0]">Discover heirloom-worthy jewellery and explore your golden milestones with Shri Darshan Jewellers.</p>
          </div>
        </section>

        <section aria-label="Illustrative planning highlights" className="mx-auto grid w-[88%] max-w-[1440px] gap-4 py-10 sm:grid-cols-3 lg:w-[75%]">
          {[["₹5,000", "Illustrative monthly contribution"], ["4", "Illustrative planning horizons"], ["Rate-Wise", "Explore an assumed gold rate"]].map(([value, label]) => (
            <div key={value} className="border border-[#e7ddd3] bg-[#fcf8f2] p-6">
              <strong className="font-['Cormorant_Garamond',serif] text-[28px] font-medium text-[#2c2424]">{value}</strong>
              <span className="mt-2 block text-[9px] leading-4 text-[#a5978d]">{label}</span>
            </div>
          ))}
          <p className="text-[10px] leading-5 text-[#8e8179] sm:col-span-3">Illustrative preview only. Plan availability, contributions and terms have not been confirmed.</p>
        </section>

        <section className="mx-auto w-[88%] max-w-[1440px] py-12 sm:py-16 lg:w-[75%]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div><span className="text-[9px] tracking-[0.12em] text-[#a17c55]">CATEGORIES</span><h2 className="mt-2! font-['Cormorant_Garamond',serif] text-[34px] leading-tight font-medium">Categories &amp; Collections</h2></div>
            <p className="max-w-[380px] text-[10px] leading-5 text-[#9b8d85]">Explore curated jewellery silhouettes, from ceremonial Rani haars to intricate Jadau rings and Polki kadas.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-8">
            {categories.map((category) => (
              <article key={category.title} className="flex min-w-0 flex-col bg-[#fcf8f2] p-3 text-center sm:p-5">
                <img src={category.image} alt="" className="aspect-[3/4] w-full rounded-t-full object-cover" />
                <h3 className="mt-5! font-['Cormorant_Garamond',serif] text-[18px] leading-tight font-medium text-[#a17c55] uppercase">{category.title}</h3>
                <p className="mt-2! flex-1 text-[10px] leading-5 text-[#b2a399]">{category.description}</p>
                <a href="#product-collection" className="mt-4 inline-flex min-h-10 items-center justify-center rounded-sm border border-[#660033] px-3 text-[9px] font-medium tracking-[0.1em] text-[#660033] hover:bg-[#660033]/5">EXPLORE</a>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#fcf8f2] py-14 sm:py-20">
          <div className="mx-auto grid w-[88%] max-w-[1440px] items-center gap-10 md:grid-cols-[1fr_0.8fr] lg:w-[75%] lg:gap-20">
            <div>
              <span className="text-[9px] tracking-[0.12em] text-[#a17c55]">YOUR DREAM. YOUR PACE.</span>
              <h2 className="mt-4! font-['Cormorant_Garamond',serif] text-[38px] leading-[1.05] font-medium sm:text-[48px]">Not just a savings plan.<br />A story in gold.</h2>
              <p className="mt-5! max-w-[560px] text-xs leading-6 text-[#9b8d85]">From considering monthly contributions to choosing your dream jewellery, explore each milestone at your own pace.</p>
              <div className="mt-6 grid grid-cols-3 border-y border-[#e6dcd2] py-4 text-center">
                {[["Transparent", "ILLUSTRATIVE"], ["4 Planning", "HORIZONS"], ["Personal", "GOAL SETTING"]].map(([title, subtitle]) => <div key={title} className="border-r border-[#e6dcd2] px-1 last:border-0"><strong className="block text-[10px]">{title}</strong><span className="mt-1 block text-[8px] text-[#ad9c92]">{subtitle}</span></div>)}
              </div>
              <button type="button" onClick={() => calculatorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })} className="mt-6 min-h-12 rounded-md bg-[#660033] px-10 text-xs! text-white! hover:bg-[#810e49]">Design my plan</button>
            </div>
            <img src={story} alt="Model wearing traditional jewellery" className="aspect-[4/3] w-full object-cover object-[center_30%]" />
          </div>
        </section>

        <div ref={calculatorRef}><SavingsCalculator /></div>

        <section className="bg-[#fcf8f2] py-14 sm:py-20">
          <div className="mx-auto w-[88%] max-w-[1440px] lg:w-[75%]">
            <span className="text-[9px] tracking-[0.12em] text-[#a17c55]">SIMPLE &amp; TRANSPARENT</span>
            <h2 className="mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-tight font-medium">How It Works</h2>
            <p className="mt-3! text-[10px] leading-5 text-[#9b8d85]">Illustrative steps only. Enrollment, payments and account tracking are not connected.</p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map(([title, description], index) => (
                <article key={title} className="relative min-w-0">
                  <span className="font-['Cormorant_Garamond',serif] text-[14px] text-[#a17c55]">STEP &nbsp; <strong className="text-[24px]">{String(index + 1).padStart(2, "0")}</strong></span>
                  <h3 className="mt-3! font-['Poppins',sans-serif]! text-sm! font-medium">{title}</h3>
                  <p className="mt-3! max-w-[220px] text-[10px] leading-5 text-[#9b8d85]">{description}</p>
                  {index < steps.length - 1 && <svg viewBox="0 0 42 20" className="absolute top-12 -right-4 hidden h-5 w-10 fill-none stroke-[#660033] lg:block" strokeWidth="1.5" aria-hidden="true"><path d="M2 14c10-8 22-8 34-2m-6-6 7 6-9 2" /></svg>}
                </article>
              ))}
            </div>
          </div>
        </section>
        <OurPromise />
      </main>
    </MainLayout>
  );
}
