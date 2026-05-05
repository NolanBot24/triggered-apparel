import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import FeaturedProducts from "@/components/FeaturedProducts";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedProducts />

      {/* Values section */}
      <section className="py-20 lg:py-28 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
            {[
              {
                number: "01",
                title: "Built American",
                description:
                  "Every stitch, every seam, every design — made to honor the values that built this nation.",
              },
              {
                number: "02",
                title: "Unapologetic",
                description:
                  "We don't do subtle. We don't do neutral. We say what we mean and we wear it proud.",
              },
              {
                number: "03",
                title: "Built to Last",
                description:
                  "Premium materials. Heavyweight construction. Gear that outlasts the trends.",
              },
            ].map((item) => (
              <div key={item.number} className="group">
                <span className="text-brand-red/30 font-display text-5xl lg:text-6xl leading-none">
                  {item.number}
                </span>
                <h3 className="mt-4 text-2xl lg:text-3xl font-display text-brand-white tracking-[0.03em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-brand-gray font-body text-sm leading-relaxed tracking-wide">
                  {item.description}
                </p>
                <div className="mt-6 w-12 h-0.5 bg-brand-red/40 group-hover:w-20 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-brand-black" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 50%, #B31942 0%, transparent 50%), radial-gradient(circle at 75% 50%, #B31942 0%, transparent 50%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-display text-brand-white leading-[1.05] tracking-[0.02em]">
            Ready to Make a
            <br />
            <span className="text-brand-red">Statement</span>?
          </h2>
          <p className="mt-6 text-brand-gray font-body text-base lg:text-lg max-w-lg mx-auto leading-relaxed tracking-wide">
            Join thousands of Americans who wear their convictions on their
            sleeve — literally.
          </p>
          <a
            href="/shop"
            className="mt-10 inline-flex items-center gap-3 bg-brand-red text-brand-white px-10 py-4 text-sm font-body font-bold tracking-[0.2em] uppercase hover:bg-brand-red/90 transition-all duration-200"
          >
            Shop the Collection →
          </a>
        </div>
      </section>
    </>
  );
}
