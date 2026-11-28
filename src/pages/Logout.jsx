import { useEffect, useRef, useState } from "react";

export default function Logout({ onCancel }) {
  const dialogRef = useRef(null);
  const cancelRef = useRef(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    cancelRef.current.focus();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  function dismiss() {
    dialogRef.current.close();
    onCancel();
  }

  return (
    <dialog ref={dialogRef} aria-labelledby="logout-title" aria-describedby="logout-description" onCancel={(event) => { event.preventDefault(); dismiss(); }} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); dismiss(); } }} className="fixed m-auto w-[calc(100%-2rem)] max-w-[582px] border border-[#e1d9cf] bg-[#fdf9f3] p-0 text-center text-[#181313] shadow-[0_12px_40px_rgba(47,29,25,0.12)] backdrop:bg-black/35">
      <div className="relative px-5 pt-[83px] pb-5 font-['Poppins',sans-serif] sm:px-10">
        <button type="button" aria-label="Close logout confirmation" onClick={dismiss} className="absolute top-5 right-5 grid h-11 w-11 place-items-center text-[#151515] focus-visible:outline-2 focus-visible:outline-[#660033]">
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true"><path d="M4 4l16 16M20 4 4 20" /></svg>
        </button>
        <svg viewBox="300 105 43 42" className="mx-auto h-[42px] w-[43px] fill-[#f94f4f]" aria-hidden="true"><path d="M337.689 136.313H334.393C334.168 136.313 333.957 136.411 333.817 136.584C333.489 136.983 333.137 137.367 332.767 137.733C331.252 139.249 329.458 140.457 327.484 141.291C325.438 142.155 323.24 142.598 321.02 142.594C318.774 142.594 316.599 142.153 314.556 141.291C312.581 140.457 310.787 139.249 309.273 137.733C307.756 136.222 306.546 134.431 305.71 132.459C304.843 130.416 304.407 128.245 304.407 126C304.407 123.755 304.848 121.584 305.71 119.541C306.545 117.567 307.745 115.791 309.273 114.267C310.801 112.744 312.578 111.544 314.556 110.709C316.599 109.847 318.774 109.406 321.02 109.406C323.265 109.406 325.44 109.842 327.484 110.709C329.462 111.544 331.239 112.744 332.767 114.267C333.137 114.638 333.484 115.022 333.817 115.416C333.957 115.589 334.173 115.688 334.393 115.688H337.689C337.984 115.688 338.167 115.359 338.003 115.111C334.407 109.524 328.117 105.825 320.968 105.844C309.737 105.872 300.732 114.989 300.845 126.206C300.957 137.245 309.948 146.156 321.02 146.156C328.149 146.156 334.412 142.463 338.003 136.889C338.162 136.641 337.984 136.313 337.689 136.313ZM341.856 125.705L335.204 120.455C334.956 120.258 334.595 120.436 334.595 120.75V124.313H319.876C319.67 124.313 319.501 124.481 319.501 124.688V127.313C319.501 127.519 319.67 127.688 319.876 127.688H334.595V131.25C334.595 131.564 334.96 131.742 335.204 131.545L341.856 126.295C341.901 126.26 341.937 126.215 341.962 126.164C341.987 126.113 342 126.057 342 126C342 125.943 341.987 125.887 341.962 125.836C341.937 125.785 341.901 125.74 341.856 125.705Z" /></svg>
        <p className="mt-3! font-['Cormorant_Garamond',serif] text-[16px] text-[#a17c55]">SIGN OUT</p>
        <h2 id="logout-title" className="mt-5! font-['Cormorant_Garamond',serif] text-[32px] leading-[1.05] font-medium text-[#151010] sm:text-[40px]">Are You Sure You Want<br />To Logout?</h2>
        <p id="logout-description" className="sr-only">Preview only: there is no active account session to sign out of.</p>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => setMessage("Sign-out is not connected. No account session was changed.")} className="min-h-14 rounded-xl bg-[#660033] px-2 text-xs! text-white! hover:bg-[#810e49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660033]">Yes Logout</button>
          <button ref={cancelRef} type="button" onClick={dismiss} className="min-h-14 rounded-xl border border-[#7f7a75] bg-transparent px-2 text-xs! text-[#827773] hover:border-[#660033] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660033]">Cancel</button>
        </div>
        {message && <p role="status" className="mt-4! text-xs leading-5 text-[#660033]">{message}</p>}
      </div>
    </dialog>
  );
}
