import { useState } from "react";
import heroImage from "../assets/home-hero.png";

const images = import.meta.glob("../assets/home/*.png", { eager: true, query: "?url", import: "default" });
const image = (name) => images[`../assets/home/${name}.png`];

const curated = ["Bridal Stories", "The Necklas Edit", "Crafted Details", "Golden Celebration"];
const categories = [
  ["Necklaces & Rani Haars", "Multi-strand Polki, emerald drops & royal pendants"],
  ["Polki Chokers", "Collar statement chokers with South Sea pearl fringe"],
  ["Kundan Kada & Bangles", "Articulated screw-cuffs with peacock Meenakari inner liners"],
  ["Jhumka & Earrings", "Chandbalis, chandelier drops & Basra pearl bell trios"],
];
const products = [
  ["Necklaces", 1], ["Necklaces", 2], ["Earrings", 3], ["Necklaces", 4], ["Earrings", 5],
  ["Rings", 6], ["Earrings", 7], ["Necklaces", 8], ["Rings", 9], ["Necklaces", 10],
];
const filters = ["All", "Necklaces", "Earrings", "Rings", "Bangles", "Bracelets", "Pendants", "Chains", "Mangalsutra"];

const promises = [
  {
    title: "GIA & IGI Certified Polki",
    description: "Every uncut Golconda diamond is independently graded for authenticity and provenance.",
    icon: <><path d="M5 4h14l3 5-10 12L2 9l3-5Z" /><path d="M2 9h20M12 21 8 9l4-5 4 5-4 12Z" /></>,
  },
  {
    title: "Royal Jaipur Hallmark",
    description: "BIS Hallmarked 22k antique gold stamped with the Mewara Atelier archival crest.",
    icon: <><circle cx="12" cy="9" r="7" /><path d="M8 15v6l4-2 4 2v-6M12 5.5l.8 2.2h2.3l-1.9 1.4.7 2.2-1.9-1.3-1.9 1.3.7-2.2-1.9-1.4h2.3L12 5.5Z" /></>,
  },
  {
    title: "Insured Global Concierge",
    description: "Armored, white-glove delivery to Jaipur, Udaipur, London, New York, and worldwide.",
    icon: <><path d="m12 2-8 3v6c0 5 3.2 9.2 8 11 4.8-1.8 8-6 8-11V5l-8-3Z" /><rect x="9" y="10" width="6" height="5" rx="1" /><path d="M10 10V8.5a2 2 0 0 1 4 0V10" /></>,
  },
  {
    title: "Lifetime Karigar Care",
    description: "Complimentary heirloom cleaning, Meenakari restoration, and bespoke resizing.",
    icon: <><path d="m14 7 3-3 3 3-3 3M5 19l9-9M4 20l2 1 2-2-2-2-2 2ZM5 4l4 4-2 2-4-4V4h2ZM9 10l10 10M18 18l2 2" /></>,
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{description && <p>{description}</p>}</div>;
}

function ProductGrid({ items }) {
  const [message, setMessage] = useState("");

  return (
    <>
      <div className="product-grid">
        {items.map(([category, number]) => (
          <article className="product-card" key={number}>
            <img src={image(`product-${number}`)} alt={`${category} jewellery`} />
            <span className="product-category">{category}</span>
            <h3>Heritage Emerald Necklace</h3>
            <span className="product-detail">22k gold</span>
            <div className="product-price"><span><small>PRICE</small>₹ 1,85,000</span><button type="button" onClick={() => setMessage("Product details are not connected yet.")}>Details ↗</button></div>
          </article>
        ))}
      </div>
      {message && <p className="preview-notice" role="status">{message}</p>}
    </>
  );
}

function ImageStories({ prefix, title, eyebrow, id }) {
  const [message, setMessage] = useState("");

  return (
    <section className="home-section warm-section" id={id}>
      <div className="home-container">
        <SectionHeading eyebrow={eyebrow} title={title} description="Explore timeless jewellery crafted to celebrate elegance, tradition and every special moment." />
        <div className="story-grid">{[1, 2, 3, 4].map((number) => <button type="button" key={number} aria-label={`Play jewellery story ${number}`} onClick={() => setMessage("Story videos are not connected yet.")}><img src={image(`${prefix}-${number}`)} alt="" /></button>)}</div>
        {message && <p className="preview-notice" role="status">{message}</p>}
      </div>
    </section>
  );
}

function SavingsCalculator() {
  const [monthly, setMonthly] = useState("10000");
  const [months, setMonths] = useState("24");
  const [rate, setRate] = useState("7000");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const barCount = Math.min(result?.months ?? 24, 24);

  function calculate(event) {
    event.preventDefault();
    const contribution = Number(monthly) * Number(months);
    if (!Number.isSafeInteger(contribution) || !Number.isFinite(Number(rate))) {
      setResult(null);
      setError("Please enter smaller values for the estimate.");
      return;
    }
    setError("");
    setResult({ contribution, grams: contribution / Number(rate), rate: Number(rate), months: Number(months) });
  }

  return (
    <section className="home-section" id="gold-plans">
      <div className="home-container savings-card">
        <form className="savings-form" onSubmit={calculate}>
          <span className="eyebrow">BUILD YOUR ELEGANT FUTURE</span>
          <h2>Your golden future,<br /><em>calculated beautifully.</em></h2>
          <p>Adjust your contribution and explore different gold-rate scenarios.</p>
          <label>Monthly contribution (₹)<input type="number" min="1" required value={monthly} onChange={(event) => { setMonthly(event.target.value); setResult(null); setError(""); }} /></label>
          <div className="savings-fields">
            <label>Duration (months)<input type="number" min="1" required value={months} onChange={(event) => { setMonths(event.target.value); setResult(null); setError(""); }} /></label>
            <label>Gold rate (₹/gram)<input type="number" min="1" required value={rate} onChange={(event) => { setRate(event.target.value); setResult(null); setError(""); }} /></label>
          </div>
          <button className="primary-button" type="submit">Calculate My Savings <span aria-hidden="true">→</span></button>
          {error && <p className="preview-notice" role="status">{error}</p>}
        </form>
        <div className="savings-result" style={{ "--savings-background": `url(${image("savings-background")})` }}>
          <span className="eyebrow">YOUR GOLDEN OUTLOOK</span>
          <h3>An idea of what<br />could grow.</h3>
          <div className="savings-stats" role="status">
            <div><span>YOUR CONTRIBUTIONS</span><strong>{result ? `₹${result.contribution.toLocaleString("en-IN")}` : "—"}</strong></div>
            <div><span>ASSUMED GOLD RATE</span><strong>{result ? `₹${result.rate.toLocaleString("en-IN")} /g` : "—"}</strong></div>
            <div><span>ESTIMATED GOLD</span><strong>{result ? `${result.grams.toFixed(2)} grams` : "—"}</strong></div>
          </div>
          <div className="savings-chart" aria-hidden="true">
            <span>{result ? `${result.months} month illustration` : "Illustration"}</span>
            <div className="gold-bars">{Array.from({ length: barCount }, (_, i) => <span key={i} style={{ height: `${((i + 1) / barCount) * 100}%` }} />)}</div>
            <div className="savings-chart-labels"><span>First contribution</span><span>Final contribution</span></div>
          </div>
          <small>Illustrative estimate only; gold prices can change.</small>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [filter, setFilter] = useState("All");
  const visibleProducts = filter === "All" ? products : products.filter(([category]) => category === filter);

  return (
    <main>
      <section className="home-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-content"><span>MEWARA ATELIER · JAIPUR · LONDON · NEW YORK</span><h1>The Royal Polki &amp; Kundan<br />Collection</h1><p>Handcrafted in 22K antique gold and uncut Golconda diamonds.<br />A contemporary tribute to Jaipur’s royal ateliers.</p><div><a className="primary-button" href="#collections">SHOP COLLECTION</a><a className="hero-link" href="#new-arrivals">EXPLORE NEW ARRIVAL</a></div></div>
      </section>
      <div className="heritage-strip"><div><strong>1980</strong><span>Founded in Jaipur</span></div><div><strong>22K</strong><span>ANTIQUE GOLD</span></div><div><strong>100%</strong><span>CERTIFIED UNCUT GOLD</span></div></div>

      <section className="home-section warm-section" id="collections">
        <div className="home-container"><SectionHeading eyebrow="01 / SIGNATURE PILLARS" title="Curated Creations" description="Each creation is conceived as a singular heirloom, uniting centuries-old Rajasthani jharokha geometry with museum-grade gemstones." />
          <div className="collection-grid">{curated.map((title, i) => <a href="#categories" className="collection-card" key={title}><img src={image(`curated-${i + 1}`)} alt="" /><span>{title}</span></a>)}</div>
        </div>
      </section>

      <section className="home-section" id="categories">
        <div className="home-container"><SectionHeading eyebrow="02 / CATEGORIES" title="Categories & Collections" description="Traverse our curated catalog by heirloom silhouettes—from ceremonial Rani haars to intricate hand-enamelled Jadau rings." />
          <div className="collection-grid">{categories.map(([title, description], i) => <article className="category-card" key={title}><img src={image(`category-${i + 1}`)} alt="" /><h3>{title}</h3><p>{description}</p><a href="#new-arrivals">EXPLORE</a></article>)}</div>
        </div>
      </section>

      <section className="home-section" id="new-arrivals">
        <div className="home-container"><SectionHeading eyebrow="03 / THE LATEST EDIT" title="NEW ARRIVALS" description="Fresh inspiration for your next beautiful moment." />
          
          <div className="filter-row"><div className="filters" aria-label="Filter products by category">{filters.map((name) => <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>)}</div><a className="outline-button" href="#best-sellers">VIEW ALL DESIGNS ↗</a></div>
          {visibleProducts.length ? <ProductGrid items={visibleProducts} /> : <p className="empty-products">No preview items in this category yet.</p>}
        </div>
      </section>

      <section className="home-section warm-section" id="guide">
        <div className="home-container"><SectionHeading eyebrow="04 / STORIES SET IN GOLD" title="Feature Collection" description="Hear from our happy customers and discover the trust, love and
memorable experiences that make Shridarshan special." />
          <div className="feature-grid">{["The Maharani Edit", "The Jharokha Collection"].map((title, i) => <a href="#new-arrivals" key={title}><img src={image(`feature-${i + 1}`)} alt="" /><div className="feature-copy"><h3>{title}</h3><span className="feature-explore">Explore ↗</span><p>{i === 0 ? "Heirloom for a new beginning" : "Where architecture becomes adornment"}</p></div></a>)}</div>
        </div>
      </section>

      <section className="home-section" id="best-sellers">
        <div className="home-container"><SectionHeading eyebrow="05 / BEST SELLER" title="Loved For a Reason" description="Fresh inspiration for your next beautiful moment." /><ProductGrid items={products.slice(5)} />
          <div className="custom-card" id="services">
            <img src={image("custom-sketch")} alt="A jewellery design being sketched" />
            <div className="custom-content" style={{ "--custom-art": `url(${image("custom-rings")})` }}>
              <span className="eyebrow">YOUR IMAGINATION. OUR INSPIRATION.</span>
              <h2>Custom Design<br /><em>Your Jewellery</em></h2>
              <p>A piece that tells your story. Share your inspiration and explore the possibilities with a personal design enquiry.</p>
              <div className="custom-steps"><span>01 <small>Share your idea</small></span><span>02 <small>Explore the details</small></span><span>03 <small>Make it personal</small></span></div>
              <a className="primary-button" href="#contact">START YOUR CUSTOM DESIGN ↗</a>
            </div>
          </div>
        </div>
      </section>

      <ImageStories prefix="motion" eyebrow="05 / JEWELLERY IN MOTION / @SHRIDARSHAN" title="A closer look at extraordinary" />
      <SavingsCalculator />

      <section className="home-section warm-section" id="about">
        <div className="home-container about-grid"><img src={image("owner")} alt="Shridarshan founder" /><div><span className="eyebrow">06 / ABOUT OWNER</span><h2>The Vision Behind Shridarshan</h2><p>Shridarshan was built with a passion for timeless jewellery, elegance and the beauty of traditional craftsmanship. Driven by a vision to bring together Rajasthan’s rich cultural heritage and modern jewellery designs, every piece tells a story and celebrates individuality.</p><p>With a focus on quality, trust and attention to detail, Shridarshan aims to make every customer feel special through beautifully crafted jewellery.</p><a className="primary-button" href="#services">START YOUR CUSTOM DESIGN ↗</a></div></div>
      </section>
      <ImageStories prefix="story" eyebrow="07 / CUSTOMER REVIEW" title="Story that make us smile" id="stories" />

      <section className="promise-section">
        <div className="home-container promise-grid">
          <div>
            <span className="eyebrow">08 / OUR PROMISE</span>
            <h2>Authentic Quality, Always.</h2>
            <p>At Shridarshan, quality is at the heart of everything we create. Every jewellery piece reflects our commitment to authenticity, purity and fine craftsmanship. From carefully selected materials to intricate finishing, we pay attention to every detail to ensure you receive jewellery that meets the highest standards. Our promise is to bring you genuine quality, timeless beauty and complete confidence with every purchase. Because your trust is as precious as the jewellery you wear.</p>
          </div>
          <div className="promise-cards">
            {promises.map(({ title, description, icon }) => (
              <div key={title}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
