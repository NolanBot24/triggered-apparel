export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-brand-red font-body text-xs tracking-[0.25em] uppercase font-semibold">
              Our Story
            </span>
            <h1 className="mt-3 text-5xl sm:text-6xl lg:text-7xl font-display text-brand-white leading-[1.05] tracking-[0.02em]">
              About Us
            </h1>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 lg:py-28 bg-brand-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display text-brand-black leading-[1.05] tracking-[0.02em]">
                We exist to give{" "}
                <span className="text-brand-red">voice</span> to the voiceless.
              </h2>
              <div className="mt-8 w-16 h-1 bg-brand-red" />
            </div>
            <div className="space-y-6">
              <p className="text-brand-black/80 font-body text-base lg:text-lg leading-relaxed tracking-wide">
                Triggered Apparel was founded on a simple belief: your clothes
                should say as much as your voice. In a world that demands silence
                and conformity, we choose to speak loud.
              </p>
              <p className="text-brand-gray font-body text-base leading-relaxed tracking-wide">
                Born in 2026, we are a veteran-owned, American-operated brand
                dedicated to creating premium apparel for patriots. Every design,
                every drop, every detail — built for those who refuse to kneel.
              </p>
              <p className="text-brand-gray font-body text-base leading-relaxed tracking-wide">
                We don&apos;t follow trends. We don&apos;t ask permission. We
                print what we believe and we wear it proud.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red font-body text-xs tracking-[0.25em] uppercase font-semibold">
              What We Stand For
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-display text-brand-white leading-[1.05] tracking-[0.02em]">
              The Triggered Creed
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[
              {
                title: "Freedom First",
                desc: "Every design is a celebration of the liberties that make America exceptional. We don't blur the line — we draw it in bold.",
              },
              {
                title: "Quality Uncompromised",
                desc: "Heavyweight cottons. Reinforced stitching. Premium prints that won't crack or fade. We build gear that outlasts the trends.",
              },
              {
                title: "American Made",
                desc: "From design to fulfillment, we keep it stateside. Supporting American jobs and American families.",
              },
              {
                title: "No Apologies",
                desc: "We don't do focus groups. We don't do watered-down messaging. If it offends the faint of heart, it belongs in our collection.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="border border-brand-gray/20 p-8 hover:border-brand-red/30 transition-colors duration-300"
              >
                <h3 className="text-xl lg:text-2xl font-display text-brand-white tracking-[0.03em]">
                  {value.title}
                </h3>
                <p className="mt-4 text-brand-gray font-body text-sm leading-relaxed tracking-wide">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-white">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display text-brand-black leading-[1.05] tracking-[0.02em]">
            Ready to Join the
            <br />
            <span className="text-brand-red">Movement</span>?
          </h2>
          <p className="mt-4 text-brand-gray font-body text-base leading-relaxed tracking-wide">
            Stop blending in. Start standing out.
          </p>
          <a
            href="/shop"
            className="mt-8 inline-flex items-center gap-3 bg-brand-black text-brand-white px-10 py-4 text-sm font-body font-bold tracking-[0.2em] uppercase hover:bg-brand-black/90 transition-all duration-200"
          >
            Shop the Collection →
          </a>
        </div>
      </section>
    </>
  );
}
