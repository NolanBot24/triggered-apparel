export default function Marquee() {
  return (
    <div className="relative w-full overflow-hidden bg-brand-black border-y border-brand-red/20 py-3">
      <div className="flex whitespace-nowrap animate-marquee">
        {/* First set */}
        {[...Array(3)].map((_, i) => (
          <span key={i} className="mx-8 flex items-center gap-8">
            <span className="text-brand-white font-display text-lg lg:text-xl tracking-[0.2em]">
              Unapologetically American
            </span>
            <span className="text-brand-red text-lg">✦</span>
            <span className="text-brand-white font-display text-lg lg:text-xl tracking-[0.2em]">
              Unapologetically American
            </span>
            <span className="text-brand-red text-lg">✦</span>
            <span className="text-brand-white font-display text-lg lg:text-xl tracking-[0.2em]">
              Unapologetically American
            </span>
            <span className="text-brand-red text-lg">✦</span>
            <span className="text-brand-white font-display text-lg lg:text-xl tracking-[0.2em]">
              Unapologetically American
            </span>
            <span className="text-brand-red text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
