import { useRef, useState } from "react";
import { Decorations, JewellerySlideshow } from "./ShridarshanSignIn";
import brandReference from "./assets/brand-reference.png";

const CODE_LENGTH = 6;

export default function ShridarshanOtpVerify({ onVerify, onResend }) {
  const [digits, setDigits] = useState(Array(CODE_LENGTH).fill(""));
  const [message, setMessage] = useState("");
  const inputs = useRef([]);

  function enterDigits(index, value) {
    const entered = value.replace(/\D/g, "").slice(0, CODE_LENGTH - index);
    setDigits((current) => {
      const next = [...current];
      if (!entered) {
        next[index] = "";
      } else {
        for (let offset = 0; offset < entered.length; offset += 1) {
          next[index + offset] = entered[offset];
        }
      }
      return next;
    });
    setMessage("");
    if (entered) {
      inputs.current[Math.min(index + entered.length, CODE_LENGTH - 1)]?.focus();
    }
  }

  function handleKeyDown(event, index) {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < CODE_LENGTH - 1) {
      event.preventDefault();
      inputs.current[index + 1]?.focus();
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const code = digits.join("");
    if (code.length !== CODE_LENGTH) {
      setMessage("Please enter your 6-digit OTP.");
      return;
    }
    if (typeof onVerify !== "function") {
      setMessage("OTP verification is not connected yet.");
      return;
    }
    setMessage("");
    onVerify(code);
  }

  function handleResend() {
    if (typeof onResend !== "function") {
      setMessage("OTP resend is not connected yet.");
      return;
    }
    setMessage("");
    onResend();
  }

  return (
    <main className="login-page relative flex h-[100dvh] flex-col overflow-clip bg-[#fdf4e9] text-[#660033] lg:flex-row">
      <JewellerySlideshow desktopWidth="lg:w-[53.4%]" />
      <section className="auth-panel relative flex w-full shrink-0 justify-center px-6 pb-6 pt-4 sm:px-12 lg:w-[46.6%] lg:px-8 lg:pb-8 lg:pt-[8vh]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Decorations />
        </div>
        <div className="relative z-10 w-full max-w-[698px] lg:max-w-[min(698px,36.36vw)] lg:-translate-x-[30px] lg:self-start">
          <div className="mb-6 flex justify-center lg:mb-[clamp(40px,5.2vw,100px)]">
            <img src={brandReference} alt="Shridarshan Jewellers" className="w-[150px] lg:w-[clamp(150px,17.7vw,340px)]" />
          </div>

          <h1 className="display-heading mb-6 text-[40px] leading-[1.1] lg:mb-[clamp(28px,3.54vw,68px)] lg:text-[clamp(40px,3.75vw,72px)]">
            Verify your mobile<br />number
          </h1>

          <form onSubmit={handleSubmit} noValidate>
            <p id="otp-instructions" className="mb-3 text-[11px] lg:mb-[clamp(12px,0.94vw,18px)] lg:text-[clamp(10px,0.73vw,14px)]">
              We&apos;ve sent a 6-digit OTP to your registered mobile number.
            </p>
            <div className="grid grid-cols-6 gap-2 sm:gap-4" role="group" aria-label="6-digit OTP" aria-describedby={message ? "otp-instructions otp-message" : "otp-instructions"}>
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => { inputs.current[index] = element; }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  aria-label={`OTP digit ${index + 1}`}
                  maxLength={1}
                  value={digit}
                  placeholder="0"
                  onFocus={(event) => event.target.select()}
                  onChange={(event) => enterDigits(index, event.target.value)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  onPaste={(event) => {
                    event.preventDefault();
                    enterDigits(index, event.clipboardData.getData("text"));
                  }}
                  className="h-[50px] min-w-0 rounded-[12px] border border-[#E5DCD2] bg-transparent text-center text-[14px] text-[#660033] outline-none placeholder:text-[#660033]/40 focus:border-[#660033] lg:h-[clamp(42px,3.125vw,60px)]"
                />
              ))}
            </div>
            <div className="mt-2 text-right">
              <button type="button" onClick={handleResend} className="text-[10px] text-[#FF4343] hover:underline lg:text-[12px]">Resend OTP</button>
            </div>
            <button type="submit" className="mt-5 h-[50px] w-full rounded-[12px] bg-[#660033] text-[12px] text-white transition-colors hover:bg-[#790d42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660033] lg:h-[clamp(42px,3.02vw,58px)] lg:text-[clamp(10px,0.73vw,14px)]">
              Verify &amp; Confirm
            </button>
            {message && <p id="otp-message" role="status" className="mt-2 text-center text-[11px] text-[#a3394c]">{message}</p>}
          </form>
        </div>
      </section>
    </main>
  );
}
