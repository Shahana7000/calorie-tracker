import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <div className="flex items-center justify-between gap-4 relative z-50">

        {/* LOGO */}
        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-md">
          <img
            src="/logo_buddy.png"
            alt="Logo"
            className="w-9 h-9 object-contain"
          />
        </div>

        {/* DESKTOP NAV */}
        <div className="hidden lg:flex bg-[#F3F3F3] px-10 py-4 rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.1)] items-center gap-10">
          {["Home", "Meet Buddy", "Features", "Blog"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-brown font-semibold relative after:content-[''] after:absolute after:left-0 after:-bottom-1
              after:w-0 after:h-[2px] after:bg-black
              after:transition-all after:duration-300
              hover:after:w-full"
            >
              {item}
            </a>
          ))}

          {/* Mobile App Button */}
          <button
            className="
              flex items-center gap-2
              bg-gradient-to-r from-[#FEA722] to-[#563118]
              text-white px-6 py-3 rounded-full
              font-semibold shadow-md
              transition-all duration-300 ease-out
              hover:brightness-110 hover:shadow-lg
            "
          >
            <img src="/mobile.png" alt="mobile" className="w-4 h-4" />
            <span>Mobile App</span>
          </button>
        </div>

        {/* RIGHT ACTIONS (Desktop + Tablet) */}
        <div className="hidden md:flex items-center gap-4">
          <div className="w-11 h-11 bg-white rounded-full shadow-md flex items-center justify-center hover:scale-110 transition">
            <img src="/Email.svg" alt="email" />
          </div>

          <div className="w-11 h-11 bg-white rounded-full shadow-md flex items-center justify-center hover:scale-110 transition">
            <img src="/Fithness.svg" alt="fitness" />
          </div>

          <div className="hidden lg:block text-brown font-semibold">
            <span className="text-xs opacity-60 block">Be A Fitness Coach?</span>
            Register Here
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="lg:hidden w-11 h-11 bg-white rounded-full shadow-md flex items-center justify-center"
          onClick={() => setOpen(!open)}
        >
          <span className="text-xl">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="lg:hidden mt-6 bg-white rounded-2xl shadow-xl p-6 space-y-5">

          {["Home", "Meet Buddy", "Features", "Blog"].map((item) => (
            <a
              key={item}
              href="#"
              className="block text-brown font-semibold text-lg"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}

          <button
            className="
              w-full flex items-center justify-center gap-2
              bg-gradient-to-r from-[#FEA722] to-[#563118]
              text-white py-3 rounded-full font-semibold
              shadow-md
            "
          >
            <img src="/mobile.png" alt="mobile" className="w-4 h-4" />
            Mobile App
          </button>

          <div className="flex items-center justify-center gap-4 pt-2">
            <img src="/Email.svg" className="w-8" />
            <img src="/Fithness.svg" className="w-8" />
          </div>
        </div>
      )}
    </>
  );
}