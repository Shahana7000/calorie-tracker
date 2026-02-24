
export default function Hero() {
  return (
    <section id="home">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center mt-10 lg:mt-16 relative">

        {/* LEFT CONTENT */}
        <div className="max-w-xl z-10">
          <h1 className="text-[32px] sm:text-[38px] lg:text-[46px] leading-[1.15] font-extrabold text-brown">
            Calorie Tracker Meets <br />
            Cutest Companion Ever
          </h1>

          <div className="max-w-[480px]">
            <p className="mt-6 text-[15px] sm:text-[16px] lg:text-[17px]">
              <span className="text-primary font-semibold">Steps?</span> Counted.{" "}
              <span className="text-primary font-semibold">Meals?</span> Snapped.{" "}
              <span className="text-primary font-semibold">Motivation?</span>{" "}
              <span className="font-bold text-brown">ADORABLE.</span>
            </p>

            <p className="mt-4 text-[14px] sm:text-[15px] lg:text-[16px] text-brown/80 leading-relaxed">
              Meet the app that turns your wellness into a daily celebration.
              With photo-based tracking, real-time feedback, and your own virtual pet.
            </p>
          </div>

         <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
  <button className="flex items-center gap-3 bg-gradient-to-r from-[#FEA722] to-[#563118] text-white px-8 py-4 rounded-full shadow-lg font-semibold hover:brightness-110 transition">
    <img src="/google-play.png" alt="Google Play" className="w-5 h-5" />
    <span>Get it on Google Play</span>
  </button>

  <button className="flex items-center gap-3 bg-gradient-to-r from-[#FEA722] to-[#563118] text-white px-8 py-4 rounded-full shadow-lg font-semibold hover:brightness-110 transition">
    <img src="/apple.png" alt="App Store" className="w-5 h-5" />
    <span>Download on App Store</span>
  </button>
</div>
        </div>

        {/* RIGHT VISUALS (Desktop only) */}
      <div className="relative w-full h-[320px] sm:h-[400px] md:h-[480px] lg:h-[600px]">

  {/* DOG – always visible, center → right */}
  <img
    src="/dog.png"
    alt="Buddy"
    className="
      absolute bottom-0
      left-1/2 -translate-x-1/2
      w-[200px] sm:w-[260px] md:w-[320px] lg:w-[420px]
      lg:left-auto lg:translate-x-0 lg:right-36
      z-20
    "
  />

  {/* FOOD PLATE TOP RIGHT */}
  <img
    src="/plate1.png"
    alt="Food"
    className="
      absolute
      top-2 sm:top-6 lg:top-20
      right-2 sm:right-6 lg:right-16
      w-[90px] sm:w-[130px] md:w-[160px] lg:w-[200px]
      rotate-6
      z-10
      transition duration-300 hover:scale-110
    "
  />

  {/* FOOD PLATE BOTTOM LEFT */}
  <img
    src="/plate2.png"
    alt="Salad"
    className="
      absolute
      bottom-6 sm:bottom-10 lg:bottom-12
      left-2 sm:left-6 lg:left-8
      w-[100px] sm:w-[140px] md:w-[170px] lg:w-[210px]
      -rotate-6
      z-10
      transition duration-300 hover:scale-110
    "
  />

  {/* GAUGE */}
  <img
    src="/gauge.webp"
    alt="Gauge"
    className="
      absolute
      bottom-6 sm:bottom-10 lg:bottom-14
      right-2 sm:right-6 lg:right-16
      w-[110px] sm:w-[150px] md:w-[180px] lg:w-[220px]
      z-10
      transition duration-300 hover:scale-110
    "
  />
</div>

      </div>
    </section>
  );
}