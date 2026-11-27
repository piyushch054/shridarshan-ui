import { useEffect, useState } from "react";
import bridalImage from "./assets/bridal-reference-full.png";
import bridalPink from "./assets/bridal-pink.png";
import bridalIvory from "./assets/bridal-ivory.png";
import brandReference from "./assets/brand-reference.png";
import sideLeaves from "./assets/side-leaves.png";

const slides = [
  { src: bridalImage, alt: "Bride wearing traditional gold jewellery" },
  { src: bridalPink, alt: "Bride in pink wearing traditional jewellery" },
  { src: bridalIvory, alt: "Woman in ivory wearing gold and emerald jewellery" },
];

export function Decorations() {
  return (
    <>
      <img src={sideLeaves} alt="" className="pointer-events-none absolute right-0 top-0 w-[165px]" />
      <svg className="pointer-events-none absolute -bottom-[45px] -right-[60px] w-[265px] text-[#e9cba5] opacity-20" viewBox="0 0 280 240" fill="none" aria-hidden="true">
        <path d="M140 220C94 176 91 103 140 23C189 103 186 176 140 220ZM140 220C73 210 37 163 36 97C85 105 120 148 140 220ZM140 220C207 210 243 163 244 97C195 105 160 148 140 220Z" stroke="currentColor" strokeWidth="7" />
        <path d="M140 220C70 232 29 209 6 172C49 148 104 161 140 220ZM140 220C210 232 251 209 274 172C231 148 176 161 140 220ZM105 96C94 68 75 48 50 40C46 68 52 93 65 113M175 96C186 68 205 48 230 40C234 68 228 93 215 113" stroke="currentColor" strokeWidth="7" />
      </svg>
    </>
  );
}

export function TrustIcon({ type }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" };
  if (type === "diamond") {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true" {...common}><path d="M6 3h12l4 6-10 12L2 9l4-6ZM2 9h20M12 21 8 9l4-6 4 6-4 12Z" /></svg>;
  }
  if (type === "shield") {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true" {...common}><path d="M12 2 4 5v6c0 5.3 3.4 9.5 8 11 4.6-1.5 8-5.7 8-11V5l-8-3Z" /><path d="m8 12 2.5 2.5L16 9" /></svg>;
  }
  return <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true" {...common}><circle cx="12" cy="7" r="3" /><path d="M7.5 13.5c-1.5.7-2.5 1.8-2.5 3.2 0 2.1 3.1 3.8 7 3.8s7-1.7 7-3.8c0-1.4-1-2.5-2.5-3.2M9 13c.3 2 1.3 3.4 3 4 1.7-.6 2.7-2 3-4M7.5 10.5C6 9.5 6.5 6 8.5 5M16.5 10.5c1.5-1 1-4.5-1-5" /></svg>;
}

export function JewellerySlideshow({ desktopWidth = "lg:w-1/2" }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 3000);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  return (
    <div className={`slideshow-panel relative flex min-h-0 flex-1 items-center justify-center p-[11px] lg:flex-none ${desktopWidth}`}>
      <div className="slideshow-card relative h-full w-full overflow-hidden rounded-[18px]">
        {slides.map((slide, index) => (
          <div key={slide.src} className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 motion-reduce:transition-none ${currentSlide === index ? "opacity-100" : "opacity-0"}`}>
            <img src={slide.src} alt="" aria-hidden="true" className="absolute -inset-8 h-[calc(100%+4rem)] w-[calc(100%+4rem)] max-w-none object-cover object-center blur-xl" />
            <img src={slide.src} alt={slide.alt} aria-hidden={currentSlide !== index} className="slideshow-photo relative h-full w-full object-contain object-center" />
          </div>
        ))}
        <div className="absolute bottom-[22px] left-1/2 flex -translate-x-1/2 gap-[4px]" aria-label="Image slides">
          {slides.map((slide, index) => (
            <button key={slide.src} type="button" onClick={() => setCurrentSlide(index)} aria-label={`Show slide ${index + 1}`} aria-pressed={currentSlide === index} className={`h-[9px] w-[15px] rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${currentSlide === index ? "bg-white" : "bg-white/35 hover:bg-white/70"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShridarshanSignIn({ initialMobileNumber = "", onCreateAccount }) {
  const [activeTab, setActiveTab] = useState("signin");
  const [mobileNumber, setMobileNumber] = useState(initialMobileNumber);
  const [message, setMessage] = useState("");

  function changeTab(tab) {
    if (tab === "signup" && typeof onCreateAccount === "function") {
      onCreateAccount(mobileNumber);
      return;
    }
    setActiveTab(tab);
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (mobileNumber.length !== 10) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }
    setMessage("OTP service is not connected yet.");
  }

  return (
    <main className="login-page relative flex h-[100dvh] flex-col overflow-clip bg-[#fdf4e9] text-[#660033] lg:flex-row">
      <JewellerySlideshow />

      <section className="auth-panel relative flex w-full shrink-0 items-center justify-center px-6 pb-12 pt-8 sm:px-12 lg:w-1/2 lg:px-8 lg:py-12">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Decorations />
        </div>
        <div className="auth-content relative z-10 w-full max-w-[485px] lg:-translate-x-[27px] lg:-translate-y-[9px]">
          <div className="brand-block mb-[52px] flex flex-col items-center text-center">
            <a href="#home" aria-label="Shridarshan Jewellers home"><img src={brandReference} alt="Shridarshan Jewellers" className="brand-reference w-[250px] lg:translate-x-[5px]" /></a>
          </div>

          <h1 className="display-heading mb-[52px] text-[44px] leading-none sm:text-[52px]">
            {activeTab === "signin" ? "Welcome Back" : "Create Account"}
          </h1>

          <div className="auth-tabs mb-[18px] grid grid-cols-2" role="tablist" aria-label="Account options">
            <div className="border-r border-[#e5d9d1] pr-[27px]">
              <button type="button" role="tab" aria-selected={activeTab === "signin"} onClick={() => changeTab("signin")} className={`h-[42px] w-full rounded-[8px] text-[11px] transition-colors ${activeTab === "signin" ? "bg-[#660033] text-white" : "text-[#660033] hover:bg-[#660033]/5"}`}>Sign in</button>
            </div>
            <div className="pl-[27px]">
              <button type="button" role="tab" aria-selected={activeTab === "signup"} onClick={() => changeTab("signup")} className={`h-[42px] w-full rounded-[8px] text-[11px] transition-colors ${activeTab === "signup" ? "bg-[#660033] text-white" : "text-[#660033] hover:bg-[#660033]/5"}`}>Create a Account</button>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="mobile-number" className="mb-[6px] block text-[11px]">Mobile Number</label>
            <div className="phone-field flex h-[43px] items-center rounded-[9px] border border-[#ECE4DE] bg-transparent px-[12px] focus-within:border-[#660033]">
              <svg viewBox="0 0 36 24" className="mr-[10px] h-[10px] w-[14px] shrink-0" aria-label="India" role="img"><path fill="#f93" d="M0 0h36v8H0z" /><path fill="#fff" d="M0 8h36v8H0z" /><path fill="#138808" d="M0 16h36v8H0z" /><circle cx="18" cy="12" r="2.5" fill="none" stroke="#000080" strokeWidth="1" /></svg>
              <span className="mr-[14px] text-[11px] text-[#c78b9d]">+91</span>
              <input id="mobile-number" type="tel" inputMode="numeric" autoComplete="tel-national" value={mobileNumber} onChange={(event) => { setMobileNumber(event.target.value.replace(/\D/g, "").slice(0, 10)); setMessage(""); }} placeholder="Enter your 10-digit mobile number" aria-describedby={message ? "mobile-help form-message" : "mobile-help"} className="min-w-0 flex-1 bg-transparent text-[11px] text-[#392b32] outline-none placeholder:text-[#c78b9d]" />
            </div>
            <div className="phone-help mb-[18px] mt-[8px] flex items-start justify-between gap-2 text-[9px]">
              <span id="mobile-help" className="text-[#8f8581]">We&apos;ll spend a secure OTP to verify your mobile number</span>
              <button type="button" onClick={() => setMessage("Password recovery is not available yet. Please use OTP sign in.")} className="shrink-0 text-[#C94A5A] hover:underline">Forgot Password?</button>
            </div>
            <button type="submit" className="flex h-[42px] w-full items-center justify-center gap-[10px] rounded-[8px] bg-[#660033] text-[11px] text-white transition-colors hover:bg-[#790d42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660033]">
              <svg viewBox="0 0 16 16" className="h-[12px] w-[12px]" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6" stroke="currentColor" /><path d="m5.5 8 1.7 1.7 3.3-3.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {activeTab === "signin" ? "Login with OTP" : "Create account with OTP"}
            </button>
            {message && <p id="form-message" role="status" className="mt-2 text-center text-[11px] text-[#a3394c]">{message}</p>}
          </form>

          <p className="mt-[12px] text-center text-[11px] text-[#726b68]">
            {activeTab === "signin" ? "New to Shridarshan? " : "Already have an account? "}
            <button type="button" onClick={() => changeTab(activeTab === "signin" ? "signup" : "signin")} className="font-semibold text-[#660033] hover:underline">{activeTab === "signin" ? "Create an account" : "Sign in"}</button>
          </p>

          <div className="trust-strip mt-[50px] grid grid-cols-3 text-[#a77b54]">
            <div className="flex items-center gap-[8px] pr-2"><TrustIcon type="diamond" /><span className="text-[11px] leading-[1.55]">100% Hallmarked<br />Jewellery</span></div>
            <div className="flex items-center gap-[8px] border-l border-[#e8dcd4] px-3 sm:px-[18px]"><TrustIcon type="shield" /><span className="text-[11px] leading-[1.55]">Trusted Since<br />Generations</span></div>
            <div className="flex items-center gap-[8px] border-l border-[#e8dcd4] pl-3 sm:pl-[18px]"><TrustIcon type="support" /><span className="text-[11px] leading-[1.55]">Dedicated<br />Supports</span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
