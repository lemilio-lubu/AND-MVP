export function PartnersStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full px-4 sm:px-6 ${className}`}>
      <div className="mx-auto max-w-[840px]">
        {/* Top line with centered label */}
        <div className="mx-auto flex max-w-[666px] items-center gap-4">
          <div className="h-px flex-1 bg-[#D9D9D9]" />
          <span className="text-xs font-light text-[#333333]/80 whitespace-nowrap">
            somos partners
          </span>
          <div className="h-px flex-1 bg-[#D9D9D9]" />
        </div>

        {/* Logos SVG from Figma (centered exact bounds, deepens to richer gray on hover) */}
        <div className="group my-6 flex items-center justify-center py-1">
          <img
            src="/images/figma/partners-strip.svg"
            alt="TikTok Ads, Google Ads, X Ads, Meta"
            className="h-auto w-full max-w-[600px] cursor-pointer object-contain opacity-90 transition-all duration-300 ease-out group-hover:scale-[1.015] group-hover:opacity-100 group-hover:brightness-[0.45] group-hover:contrast-150"
          />
        </div>

        {/* Bottom hairline */}
        <div className="mx-auto h-px max-w-[666px] bg-[#D9D9D9]" />
      </div>
    </div>
  );
}
