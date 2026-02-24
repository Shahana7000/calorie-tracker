
export default function SocialSidebar() {
  return (
    <div className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col items-center">
      <div className="h-10 w-[1px] bg-brown opacity-40 mb-4"></div>
      <span className="writing-mode-vertical text-brown text-xs tracking-[6px] opacity-60 mb-8">
        SOCIAL MEDIA
      </span>

      <div className="flex flex-col gap-6">
        {["facebook", "instagram", "twitter", "linkedin", "youtube"].map((icon) => (
          <a key={icon} href="#" className="inline-block">
            <img src={`/${icon}.svg`} className="w-10 hover:scale-110 transition" />
          </a>
        ))}
      </div>
    </div>
  );
}