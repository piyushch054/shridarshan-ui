import { useEffect, useRef, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import MyOrders from "./MyOrders";
import ManageAddress from "./ManageAddress";
import Logout from "./Logout";

const sections = ["Personal Information", "My Orders", "Manage Address", "Payment Method", "Password Manager", "Logout"];
const labelClass = "block text-[10px] font-medium text-[#403734]";
const fieldClass = "mt-2 block h-11 w-full rounded-sm border border-[#e9ded5] bg-white px-3 text-xs! text-[#504743] outline-none focus:border-[#660033]";
const unavailable = {
  "Payment Method": "Payment methods are not connected. Please do not enter payment details.",
  "Password Manager": "Password management is not connected. Please do not enter passwords.",
};

export default function Profile() {
  const [section, setSection] = useState(() => window.location.hash === "#my-orders" ? "My Orders" : window.location.hash === "#manage-address" ? "Manage Address" : "Personal Information");
  const [details, setDetails] = useState({ name: "", email: "", mobile: "", gender: "" });
  const [address, setAddress] = useState({ name: "", email: "", mobile: "", street: "", city: "", state: "", pin: "" });
  const [message, setMessage] = useState("");
  const [showLogout, setShowLogout] = useState(() => window.location.hash === "#logout");
  const logoutButtonRef = useRef(null);

  useEffect(() => {
    function syncSection() {
      setShowLogout(window.location.hash === "#logout");
      if (window.location.hash === "#my-orders") setSection("My Orders");
      if (window.location.hash === "#manage-address") setSection("Manage Address");
      if (window.location.hash === "#profile") setSection("Personal Information");
    }
    window.addEventListener("hashchange", syncSection);
    return () => window.removeEventListener("hashchange", syncSection);
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setDetails((current) => ({ ...current, [name]: value }));
    setMessage("");
  }

  function submitDetails(event) {
    event.preventDefault();
    setMessage("Changes are shown in this preview only. Nothing was saved to an account or sent to a server.");
  }

  function closeLogout() {
    setShowLogout(false);
    logoutButtonRef.current?.focus();
    if (window.location.hash === "#logout") window.location.hash = "profile";
  }

  return (
    <MainLayout>
      <main className="font-['Poppins',sans-serif] text-[#292326]">
        <nav aria-label="Breadcrumb" className="mx-auto w-[88%] max-w-[1440px] py-6 text-[10px] text-[#9c9089] lg:w-[75%]">
          <a href="#home">Home</a><span className="mx-2">/</span><span>Profile</span>
        </nav>

        <section className="bg-[#fcf8f2]">
          <div className="mx-auto w-[88%] max-w-[1440px] py-10 lg:w-[75%]">
            <span className="text-[9px] font-medium tracking-[0.14em] text-[#660033]">— &nbsp;YOUR DETAIL</span>
            <h1 className="mt-3! font-['Cormorant_Garamond',serif] text-[36px] leading-none font-medium text-[#660033] sm:text-[42px]">My Account</h1>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto w-[88%] max-w-[1440px] lg:w-[75%]">
            <div className="grid max-w-[1150px] items-start gap-6 md:grid-cols-[280px_minmax(0,1fr)] md:gap-12">
              <nav aria-label="Account sections" className="grid grid-cols-2 gap-2 md:grid-cols-1">
                {sections.map((item) => (
                  <button key={item} ref={item === "Logout" ? logoutButtonRef : null} type="button" aria-pressed={item === "Logout" ? undefined : section === item} aria-haspopup={item === "Logout" ? "dialog" : undefined} onClick={() => { if (item === "Logout") setShowLogout(true); else setSection(item); setMessage(""); }} className={`min-h-11 border px-4 text-left text-[10px]! font-medium transition-colors ${(item === "Logout" ? showLogout : section === item) ? "border-[#660033] bg-[#660033] text-white" : "border-[#e9e3df] bg-white text-[#403734] hover:border-[#660033]"}`}>
                    {item}
                  </button>
                ))}
              </nav>

              {section === "Personal Information" ? (
                <form onSubmit={submitDetails} className="bg-[#fcf8f2] p-6 sm:p-8">
                  <h2 className="sr-only">Personal Information</h2>
                  <p className="mb-5! text-[10px] leading-5 text-[#9b8d85]">Profile preview only. Your entries stay on this page and are not saved to an account or sent to a server.</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className={`${labelClass} sm:col-span-2`}>Full Name<input name="name" value={details.name} onChange={updateField} autoComplete="name" required className={fieldClass} /></label>
                    <label className={labelClass}>Email Address<input name="email" type="email" value={details.email} onChange={updateField} autoComplete="email" required className={fieldClass} /></label>
                    <label className={labelClass}>Mobile Number (10 digits)<input name="mobile" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength="10" title="Enter a 10-digit mobile number" value={details.mobile} onChange={updateField} autoComplete="tel-national" required className={fieldClass} /></label>
                    <label className={`${labelClass} sm:col-span-2`}>Gender
                      <select name="gender" value={details.gender} onChange={updateField} className={fieldClass}>
                        <option value="">Select gender (optional)</option>
                        <option>Female</option><option>Male</option><option>Non-binary</option><option>Prefer not to say</option>
                      </select>
                    </label>
                  </div>
                  <button type="submit" className="mt-6 min-h-11 rounded-md bg-[#660033] px-6 text-[10px]! font-medium tracking-[0.06em] text-white hover:bg-[#810e49]">UPDATE CHANGES</button>
                  {message && <p role="status" aria-live="polite" className="mt-4! text-xs leading-5 text-[#660033]">{message}</p>}
                </form>
              ) : section === "My Orders" ? (
                <MyOrders />
              ) : section === "Manage Address" ? (
                <ManageAddress address={address} onChange={setAddress} />
              ) : (
                <section aria-live="polite" className="min-h-[220px] bg-[#fcf8f2] p-6 sm:p-8">
                  <h2 className="font-['Cormorant_Garamond',serif] text-[30px] leading-tight font-medium text-[#660033]">{section}</h2>
                  <p className="mt-4! max-w-[520px] text-xs leading-6 text-[#8e8179]">{unavailable[section]}</p>
                </section>
              )}
            </div>
          </div>
        </section>
      </main>
      {showLogout && <Logout onCancel={closeLogout} />}
    </MainLayout>
  );
}
