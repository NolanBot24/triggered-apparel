import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-black">
      {/* Background texture/pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 3px), repeating-linear-gradient(90deg, transparent, transparent 2px, #fff 2px, #fff 3px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Diagonal red accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-red/10 skew-x-12 origin-top-right" />

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 via-transparent to-brand-black/30" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Top badge */}
        <div className="inline-block mb-6 border border-brand-red/40 px-4 py-1.5">
          <span className="text-brand-red font-body text-xs tracking-[0.25em] uppercase font-semibold">
            Est. 2026
          </span>
        </div>

        {/* Tagline */}
        <p className="text-brand-gray font-body text-sm lg:text-base tracking-[0.3em] uppercase mb-4 animate-fade-in-up">
          Say It. Wear It. Mean It.
        </p>

        {/* Main headline */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display text-brand-white leading-[0.9] tracking-[0.02em] animate-fade-in-up">
          Triggered
          <br />
          <span className="text-brand-red">Apparel</span>
        </h1>

        {/* Subheadline */}
        <p className="mt-6 text-brand-gray font-body text-base lg:text-lg max-w-xl mx-auto leading-relaxed tracking-wide animate-fade-in-up">
          Premium apparel built for those who refuse to kneel. Unapologetically
          American. Unapologetically you.
        </p>

        {/* CTA */}
        <div className="mt-10 animate-fade-in-up">
          <Link
            href="/shop"
            className="group inline-flex items-center gap-3 bg-brand-red text-brand-white px-10 py-4 text-sm font-body font-bold tracking-[0.2em] uppercase hover:bg-brand-red/90 transition-all duration-200"
          >
            Shop Now
            <span className="group-hover:translate-x-1 transition-transform duration-200">
              →
            </span>
          </Link>
        </div>

        {/* Bottom indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-brand-gray/40 font-body text-[10px] tracking-[0.3em] uppercase">
            Scroll
          </span>
          <div className="w-[1px] h-8 bg-brand-red/40 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
