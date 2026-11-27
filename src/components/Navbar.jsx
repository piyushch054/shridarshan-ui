import { useState } from "react";
import logo from "../assets/brand-reference.png";

const links = [
  ["Home", "#home"],
  ["My collection", "#collections"],
  ["New Arrival", "#new-arrivals"],
  ["About us", "#about"],
  ["Jewellery guide", "#guide"],
  ["Services", "#services"],
  ["Contact us", "#contact"],
  ["Gold Plans", "#gold-plans"],
  ["Gifting", "#collections"],
];

export default function Navbar() {
  const [message, setMessage] = useState("");

  return (
    <header className="site-header" id="home">
      <div className="announcement">A LITTLE MORE PRECIOUS: ENJOY 10% OFF MAKING CHARGES ON YOUR FIRST ORDER &nbsp; • &nbsp; COMPLIMENTARY INSURED SHIPPING ACROSS INDIA</div>
      <div className="nav-inner">
        <a href="#home" className="nav-logo" aria-label="Shridarshan Jewellers home"><img src={logo} alt="Shridarshan Jewellers" /></a>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <a href="#new-arrivals" aria-label="Browse jewellery"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5 5" /></svg></a>
          <button type="button" aria-label="Wishlist" onClick={() => setMessage("Wishlist is not connected yet.")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 5.5a5 5 0 0 0-7 0l-1 1-1-1a5 5 0 0 0-7 7L12 20l8-7.5a5 5 0 0 0 0-7Z" /></svg></button>
          <button type="button" aria-label="Shopping bag" onClick={() => setMessage("Shopping bag is not connected yet.")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2" /></svg></button>
          <a href="#sign-in" className="account-link" aria-label="Sign in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3" /><path d="M6 19c0-3.5 2.5-5 6-5s6 1.5 6 5" /></svg></a>
        </div>
      </div>
      {message && <div className="nav-notice" role="status">{message} <button type="button" onClick={() => setMessage("")} aria-label="Dismiss message">×</button></div>}
    </header>
  );
}
