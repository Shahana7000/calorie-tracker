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
        </div>
      </div>
    </div>
  );
}