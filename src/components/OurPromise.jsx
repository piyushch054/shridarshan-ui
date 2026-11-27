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

export default function OurPromise() {
  return (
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
  );
}
