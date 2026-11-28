import { useState } from "react";

const labelClass = "block min-w-0 text-[10px] font-medium text-[#403734]";
const fieldClass = "mt-2 block h-11 w-full rounded-sm border border-[#e9ded5] bg-white px-3 text-xs! text-[#504743] outline-none focus:border-[#660033]";

export default function ManageAddress({ address, onChange }) {
  const [message, setMessage] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    onChange((current) => ({ ...current, [name]: value }));
    setMessage("");
  }

  function submitAddress(event) {
    event.preventDefault();
    setMessage("Address updated in this preview only. Nothing was saved to an account or sent to a server.");
  }

  return (
    <form onSubmit={submitAddress} className="min-w-0 bg-[#fcf8f2] p-6 sm:p-8">
      <h2 className="sr-only">Manage Address</h2>
      <p className="mb-5! text-[10px] leading-5 text-[#9b8d85]">Address preview only. Your entries stay on this page and are not saved to an account or sent to a server.</p>
      <div className="grid gap-4 sm:grid-cols-6">
        <label className={`${labelClass} sm:col-span-6`}>Full Name
          <input name="name" value={address.name} onChange={updateField} autoComplete="name" placeholder="Enter your full name" required className={fieldClass} />
        </label>
        <label className={`${labelClass} sm:col-span-3`}>Email Address
          <input name="email" type="email" value={address.email} onChange={updateField} autoComplete="email" placeholder="Enter your email address" required className={fieldClass} />
        </label>
        <label className={`${labelClass} sm:col-span-3`}>Mobile Number (10 digits)
          <input name="mobile" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength="10" title="Enter a 10-digit mobile number" value={address.mobile} onChange={updateField} autoComplete="tel-national" placeholder="Enter your mobile number" required className={fieldClass} />
        </label>
        <label className={`${labelClass} sm:col-span-6`}>Street Address
          <input name="street" value={address.street} onChange={updateField} autoComplete="street-address" placeholder="Enter your street address" required className={fieldClass} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>City
          <input name="city" value={address.city} onChange={updateField} autoComplete="address-level2" placeholder="Enter your city" required className={fieldClass} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>State
          <input name="state" value={address.state} onChange={updateField} autoComplete="address-level1" placeholder="Enter your state" required className={fieldClass} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>PIN Code
          <input name="pin" inputMode="numeric" pattern="[0-9]{6}" maxLength="6" title="Enter a 6-digit PIN code" value={address.pin} onChange={updateField} autoComplete="postal-code" placeholder="Enter PIN code" required className={fieldClass} />
        </label>
      </div>
      <button type="submit" className="mt-6 min-h-11 rounded-md bg-[#660033] px-6 text-[10px]! font-medium tracking-[0.06em] text-white! hover:bg-[#810e49]">UPDATE CHANGES</button>
      {message && <p role="status" aria-live="polite" className="mt-4! text-xs leading-5 text-[#660033]">{message}</p>}
    </form>
  );
}
