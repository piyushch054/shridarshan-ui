import MainLayout from "../layouts/MainLayout";
import OurPromise from "../components/OurPromise";
import hero from "../assets/about/hero.webp";
import craftsman from "../assets/about/craftsman.webp";
import tradition from "../assets/about/tradition.webp";
import trust from "../assets/about/trust.webp";
import tomorrow from "../assets/about/tomorrow.webp";

const values = [
  {
    title: "Tradition",
    description: "Honour Indian jewellery heritage through enduring forms and meaningful details.",
    image: tradition,
  },
  {
    title: "Trust",
    description: "Choose with clarity: confirm specifications, pricing and more before purchase.",
    image: trust,
  },
  {
    title: "Tomorrow",
    description: "Bring timeless inspirations into a contemporary, personal jewellery wardrobe.",
    image: tomorrow,
  },
];

export default function AboutUs() {
  return (
    <MainLayout>
      <main className="font-['Poppins',sans-serif] text-[#292326]">
        <nav aria-label="Breadcrumb" className="mx-auto w-[88%] max-w-[1440px] py-6 text-[10px] text-[#9c9089] lg:w-[75%]">
          <a href="#home">Home</a><span className="mx-2">/</span><span>Our story</span>
        </nav>

        <section className="relative flex min-h-[320px] items-center bg-[#220606] bg-cover bg-[70%_center] text-white md:min-h-[360px] xl:min-h-[440px] xl:bg-center" style={{ backgroundImage: `url(${hero})` }}>
          <div className="absolute inset-0 bg-gradient-to-r from-[#220606]/90 via-[#220606]/55 to-transparent lg:from-transparent lg:via-transparent" aria-hidden="true" />
          <div className="relative mx-auto w-[88%] max-w-[1440px] py-12 lg:w-[75%]">
            <span className="text-[9px] font-medium tracking-[0.16em] text-[#ddc5af]">— &nbsp;OUR STORY</span>
            <h1 className="mt-5! max-w-[680px] font-['Cormorant_Garamond',serif] text-[44px] leading-[0.98] font-medium sm:text-[58px] lg:text-[70px]">A Legacy of Trust,<br />Craftsmanship.</h1>
            <p className="mt-6! max-w-[360px] text-xs leading-6 text-[#f3e7df]">Jewellery inspired by Indian heritage, made meaningful through personal expression.</p>
          </div>
        </section>

        <section className="bg-[#fcf8f2] py-14 sm:py-20 lg:py-24">
          <div className="mx-auto grid w-[88%] max-w-[1440px] items-center gap-10 md:grid-cols-[0.9fr_1fr] md:gap-[10%] lg:w-[75%]">
            <div className="mx-auto w-full max-w-[620px] border-[7px] border-white shadow-[0_8px_24px_#4430221a] [border-radius:40%_40%_0_0/30%_30%_0_0]">
              <img src={craftsman} alt="Jewellery artisan working on a necklace" className="aspect-[4/5] w-full object-cover [border-radius:39%_39%_0_0/29%_29%_0_0]" />
            </div>
            <div>
              <span className="text-[9px] font-medium tracking-[0.16em] text-[#a17c55]">01 / ABOUT OWNER</span>
              <h2 className="mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-[1.05] font-medium sm:text-[44px]">The Vision Behind Shridarshan</h2>
              <p className="mt-5! text-xs leading-6 text-[#514747] sm:text-[13px]">Shridarshan was built with a passion for timeless jewellery, elegance and the beauty of traditional craftsmanship. Driven by a vision to bring together Rajasthan’s rich cultural heritage and modern jewellery designs, the owner believes that every piece of jewellery should tell a story and celebrate individuality.</p>
              <p className="mt-5! text-xs leading-6 text-[#514747] sm:text-[13px]">With a focus on quality, trust and attention to detail, Shridarshan aims to make every customer feel special through beautifully crafted gold, silver and diamond jewellery. The journey is not just about creating jewellery, but about building lasting relationships and becoming a part of life’s most precious moments.</p>
              <h2 className="mt-8! font-['Cormorant_Garamond',serif] text-[36px] leading-[1.05] font-medium sm:text-[44px]">Our Vision</h2>
              <p className="mt-4! text-xs leading-6 text-[#514747] sm:text-[13px]">Our vision is to make exquisite jewellery accessible to people who appreciate beauty, quality and individuality. Whether it is a traditional bridal collection, an elegant everyday accessory or a statement piece for a special occasion, we strive to offer something meaningful for every moment.</p>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20 lg:py-24">
          <div className="mx-auto w-[88%] max-w-[1440px] lg:w-[75%]">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <span className="text-[9px] font-medium tracking-[0.16em] text-[#a17c55]">OUR PHILOSOPHY</span>
                <h2 className="mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-[1.05] font-medium sm:text-[44px]">Tradition, Trust &amp; Tomorrow</h2>
              </div>
              <p className="max-w-[360px] text-xs leading-6 text-[#a3948b]">Rooted in timeless traditions, built on trust and inspired by tomorrow, we bring heritage craftsmanship and modern elegance together to create jewellery for every generation.</p>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-5 lg:mt-14">
              {values.map(({ title, description, image }) => (
                <article key={title} className="min-w-0">
                  <div className="flex aspect-square items-center justify-center overflow-hidden bg-gradient-to-b from-[#aa8868] via-[#d4bea8] to-white [border-radius:40%_40%_0_0/30%_30%_0_0]">
                    <img src={image} alt="" className="h-[88%] w-[90%] object-contain" />
                  </div>
                  <h3 className="mt-4! font-['Cormorant_Garamond',serif] text-[30px] leading-tight font-medium text-[#660033]">{title}</h3>
                  <p className="mt-1! max-w-[300px] text-xs leading-5 text-[#a3948b]">{description}</p>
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
