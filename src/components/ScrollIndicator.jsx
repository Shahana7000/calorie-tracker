
export default function ScrollIndicator() {
  return (
    <div className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 flex-col items-center">
      <span className="writing-mode-vertical text-brown text-xs tracking-[6px] opacity-50 mb-8">
        SCROLL DOWN
      </span>

      <div className="w-12 h-12 bg-gradient-to-b from-[#F09A32] to-[#D57C1F] rounded-full flex items-center justify-center shadow-lg text-white">
        ↓
      </div>
    </div>
  );
}