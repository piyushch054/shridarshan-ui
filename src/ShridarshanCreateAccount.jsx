import { useState } from "react";
import { Decorations, JewellerySlideshow, TrustIcon } from "./ShridarshanSignIn";
import brandReference from "./assets/brand-reference.png";

export default function ShridarshanCreateAccount({ initialMobileNumber = "", onRegister, onSignIn }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState(initialMobileNumber);
  const [email, setEmail] = useState("");
  const [rememberEmail, setRememberEmail] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) {
      setMessage("Please enter your full name.");
    } else if (mobile.length !== 10) {
      setMessage("Please enter a valid 10-digit mobile number.");
    } else if (!event.currentTarget.elements.email.validity.valid) {
      setMessage("Please enter a valid email address.");
    } else if (typeof onRegister !== "function") {
      setMessage("Account registration is not connected yet.");
    } else {
      setMessage("");
      onRegister({ name: name.trim(), mobile, email: email.trim(), rememberEmail });
    }
  }

  function handleSignIn() {
    if (typeof onSignIn === "function") {
      onSignIn(mobile);
    } else {
      setMessage("Sign-in navigation is not connected yet.");
    }
  }

  return (
    <main className="login-page relative flex h-[100dvh] flex-col overflow-clip bg-[#fdf4e9] text-[#660033] lg:flex-row">
      <JewellerySlideshow desktopWidth="lg:w-[53.4%]" />
      <section className="auth-panel relative flex w-full shrink-0 justify-center px-6 pb-6 pt-4 sm:px-12 lg:w-[46.6%] lg:px-8 lg:pb-6 lg:pt-[clamp(16px,1.5vw,29px)]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Decorations />
        </div>
        <div className="relative z-10 w-full max-w-[698px] lg:max-w-[min(698px,36.36vw)] lg:-translate-x-[30px] lg:self-start">
          <div className="mb-5 flex justify-center lg:mb-[clamp(48px,4.06vw,78px)]">
            <a href="#home" aria-label="Shridarshan Jewellers home"><img src={brandReference} alt="Shridarshan Jewellers" className="w-[150px] lg:w-[clamp(150px,17.7vw,340px)]" /></a>
          </div>

          <h1 className="display-heading mb-6 text-[40px] leading-[1.1] lg:mb-[clamp(32px,3.22vw,62px)] lg:text-[clamp(40px,3.75vw,72px)]">
            Begin Your Journey
          </h1>

          <div className="auth-tabs mb-5 grid grid-cols-2 lg:mb-[clamp(18px,1.4vw,27px)] lg:pr-[12px]" role="tablist" aria-label="Account options">
            <div className="border-r border-[#e5d9d1] pr-5 lg:pr-[27px]">
              <button type="button" role="tab" aria-selected="false" onClick={handleSignIn} className="h-[42px] w-full rounded-[8px] text-[11px] text-[#660033] hover:bg-[#660033]/5 lg:h-[clamp(42px,3.02vw,58px)]">Sign in</button>
            </div>
            <div className="pl-5 lg:pl-[27px]">
              <button type="button" role="tab" aria-selected="true" className="h-[42px] w-full rounded-[8px] bg-[#660033] text-[11px] text-white lg:h-[clamp(42px,3.02vw,58px)]">Create a Account</button>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-2 gap-3 lg:gap-4">
              <div className="min-w-0">
                <label htmlFor="create-name" className="mb-[4px] block text-[11px]">Full Name</label>
                <input id="create-name" name="name" type="text" autoComplete="name" required value={name} onChange={(event) => { setName(event.target.value); setMessage(""); }} placeholder="Enter your Full Name" className="h-[43px] w-full min-w-0 rounded-[9px] border border-[#ECE4DE] bg-transparent px-3 text-[11px] text-[#392b32] outline-none placeholder:text-[#c7a8a9] focus:border-[#660033] lg:h-[clamp(43px,3.125vw,60px)]" />
              </div>
              <div className="min-w-0">
                <label htmlFor="create-mobile" className="mb-[4px] block text-[11px]">Mobile Number</label>
                <div className="flex h-[43px] items-center rounded-[9px] border border-[#ECE4DE] px-3 focus-within:border-[#660033] lg:h-[clamp(43px,3.125vw,60px)]">
                  <svg viewBox="0 0 36 24" className="mr-2 h-[10px] w-[14px] shrink-0" aria-label="India" role="img"><path fill="#f93" d="M0 0h36v8H0z" /><path fill="#fff" d="M0 8h36v8H0z" /><path fill="#138808" d="M0 16h36v8H0z" /><circle cx="18" cy="12" r="2.5" fill="none" stroke="#000080" strokeWidth="1" /></svg>
                  <span className="mr-2 shrink-0 text-[11px] text-[#c78b9d]">+91</span>
                  <input id="create-mobile" name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" required value={mobile} onChange={(event) => { setMobile(event.target.value.replace(/\D/g, "").slice(0, 10)); setMessage(""); }} placeholder="Enter your 10-digit mobile no" className="min-w-0 flex-1 bg-transparent text-[11px] text-[#392b32] outline-none placeholder:text-[#c7a8a9]" />
                </div>
              </div>
            </div>

            <div className="mt-4 lg:mt-[clamp(16px,1.39vw,27px)]">
              <label htmlFor="create-email" className="mb-[4px] block text-[11px]">Email Address</label>
              <input id="create-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => { setEmail(event.target.value); setMessage(""); }} placeholder="your@gmail.com" className="h-[43px] w-full rounded-[9px] border border-[#ECE4DE] bg-transparent px-3 text-[11px] text-[#392b32] outline-none placeholder:text-[#c7a8a9] focus:border-[#660033] lg:h-[clamp(43px,3.125vw,60px)]" />
            </div>

            <label className="mt-4 flex w-fit items-center gap-1 text-[10px] text-[#9b8a83] lg:mt-[clamp(12px,1vw,19px)]">
              <input type="checkbox" checked={rememberEmail} onChange={(event) => setRememberEmail(event.target.checked)} className="h-[13px] w-[13px] accent-[#660033]" />
              Remember my email
            </label>

            <button type="submit" className="mt-4 flex h-[43px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#660033] text-[11px] text-white transition-colors hover:bg-[#790d42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660033] lg:h-[clamp(43px,3.02vw,58px)]">
              <svg viewBox="0 0 16 16" className="h-[12px] w-[12px]" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6" stroke="currentColor" /><path d="m5.5 8 1.7 1.7 3.3-3.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Register Now
            </button>
            {message && <p role="status" className="mt-2 text-center text-[11px] text-[#a3394c]">{message}</p>}
          </form>

          <p className="mt-4 text-center text-[11px] text-[#726b68]">
            Already have account? <button type="button" onClick={handleSignIn} className="font-semibold text-[#660033] hover:underline">Sign in</button>
          </p>

          <div className="trust-strip mt-[48px] grid grid-cols-3 text-[#a77b54] lg:mt-[clamp(35px,3vw,58px)]">
            <div className="flex items-center gap-[8px] pr-2"><TrustIcon type="diamond" /><span className="text-[11px] leading-[1.55]">100% Hallmarked<br />Jewellery</span></div>
            <div className="flex items-center gap-[8px] border-l border-[#e8dcd4] px-3 sm:px-[18px]"><TrustIcon type="shield" /><span className="text-[11px] leading-[1.55]">Trusted Since<br />Generations</span></div>
            <div className="flex items-center gap-[8px] border-l border-[#e8dcd4] pl-3 sm:pl-[18px]"><TrustIcon type="support" /><span className="text-[11px] leading-[1.55]">Dedicated<br />Supports</span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
