import { useState } from "react";
import footerBrand from "../assets/footer-brand.png";

const columns = [
  { title: "DISCOVER", links: [["Home", "#home"], ["My collection", "#collections"], ["New Arrival", "#new-arrivals"], ["About us", "#about"], ["Jewellery guide", "#guide"], ["Services", "#services"], ["Contact us", "#contact"], ["Customer Stories", "#stories"]] },
  { title: "HOW CAN WE HELP", links: [["Login", "#sign-in"], ["Book appointment", "#contact"], ["Delivery & Returns", "#contact"], ["Jewellery Care", "#guide"], ["Share Your Story", "#stories"]] },
];

const socialIcons = [
  ["Instagram", <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" /></>],
  ["Facebook", <path d="M14 21v-8h2.7l.4-3H14V8c0-.9.3-1.5 1.6-1.5h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H8v3h2.6v8H14Z" />],
  ["YouTube", <><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="m10 9 5 3-5 3V9Z" /></>],
  ["X", <><path d="M4 3h4.5L20 21h-4.5L4 3Z" /><path d="M19.5 3 4.5 21" /></>],
];

export default function Footer() {
  const [message, setMessage] = useState("");
  const [socialMessage, setSocialMessage] = useState("");

  function subscribe(event) {
    event.preventDefault();
    setMessage("Newsletter subscriptions are not connected yet.");
  }

  return (
    <footer id="contact">
      <div className="newsletter">
        <div className="home-container newsletter-inner">
          <div><h2>Be part of our story</h2><p>New collections, private previews and little moments of luxury.</p></div>
          <form onSubmit={subscribe}>
            <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
            <input id="newsletter-email" type="email" placeholder="Your email address" required />
            <button type="submit">Subscribe <span aria-hidden="true">→</span></button>
          </form>
          {message && <p className="newsletter-message" role="status">{message}</p>}
        </div>
      </div>
      <div className="footer-main">
        <div className="home-container">
          <span className="eyebrow">EVERY BEAUTIFUL STORY BEGINS WITH A CONVERSATION</span>
          <h2>Let’s make your next<br />moment shine.</h2>
          <div className="footer-columns">
            <div className="footer-brand">
              <img src={footerBrand} alt="Shridarshan Jewellers" />
              <p>Tradition. Trust. Tomorrow.<br />Jewellery for your most precious moments.</p>
              <div className="footer-socials" aria-label="Social media">
                {socialIcons.map(([name, icon]) => <button key={name} type="button" aria-label={name} onClick={() => setSocialMessage(`${name} is not connected yet.`)}><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></button>)}
              </div>
              {socialMessage && <p className="footer-social-status" role="status">{socialMessage}</p>}
            </div>
            {columns.map((column) => <div key={column.title}><h3>{column.title}</h3>{column.links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div>)}
            <div><h3>VISIT THE STORE</h3><p>Jaipur, Rajasthan</p><a href="#about">Discover our story ↗</a></div>
            <div><h3>MAKE IT PERSONAL</h3><p>Have a design in mind?<br />Let’s explore what makes it yours.</p><a href="#services">Begin your design ↗</a><a href="#home">↑ Back to top</a></div>
          </div>
          <div className="footer-bottom"><span>© Shridarshan Jewellers</span><span>Crafted with care</span></div>
        </div>
      </div>
    </footer>
  );
}
