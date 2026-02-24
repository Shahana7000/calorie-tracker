import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SocialSidebar from "./components/SocialSidebar";
import ScrollIndicator from "./components/ScrollIndicator";

export default function App() {
  return (
    <div className="bg-pageBg min-h-screen flex justify-center py-6 font-baloo">
      <div className="w-full max-w-[1400px] relative">
        <div className="bg-gradient-to-b from-[#F6E2B8] to-[#EFCF94] rounded-[40px] lg:rounded-[60px] min-h-[92vh] px-6 sm:px-10 lg:px-16 py-6 lg:py-10 relative">
          <Navbar />
          <Hero />
          <SocialSidebar />
          <ScrollIndicator />

          <div
  className="
    absolute bottom-0 left-0 w-full
    h-[70px] sm:h-[85px] lg:h-[95px]
    bg-gradient-to-r from-[#E6932F] to-[#C96F1F]
    rounded-b-[40px] lg:rounded-b-[60px]
    flex items-center overflow-hidden
  "
>
  <div className="marquee-wrapper w-full overflow-hidden">
    <div className="marquee-content flex gap-10 whitespace-nowrap text-white font-semibold text-[12px] sm:text-[13px] lg:text-[14px] px-6 sm:px-10">

      {/* First set */}
      <span className="marquee-item">Meal Calorie Track</span>
      <span>•</span>
      <span className="marquee-item">Calorie Burns</span>
      <span>•</span>
      <span className="marquee-item">Stats</span>
      <span>•</span>
      <span className="marquee-item">Fitness Goals</span>
      <span>•</span>
      <span className="marquee-item">Steps Count</span>
      <span>•</span>
      <span className="marquee-item">Hire Coach</span>

      {/* Duplicate set (IMPORTANT for infinite loop) */}
      <span className="ml-10 marquee-item">Meal Calorie Track</span>
      <span>•</span>
      <span className="marquee-item">Calorie Burns</span>
      <span>•</span>
      <span className="marquee-item">Stats</span>
      <span>•</span>
      <span className="marquee-item">Fitness Goals</span>
      <span>•</span>
      <span className="marquee-item">Steps Count</span>
      <span>•</span>
      <span className="marquee-item">Hire Coach</span>

    </div>
  </div>
</div>
        </div>
      </div>
    </div>
  );
}