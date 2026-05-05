import ProductCard from "@/components/ProductCard";

const products = [
  { name: "Flag & Freedom Tee", price: "$34.99", tag: "Best Seller" },
  { name: "Don't Tread Hoodie", price: "$59.99", tag: "New" },
  { name: "American Standard Cap", price: "$24.99", tag: undefined },
  { name: "Liberty or Death Tank", price: "$29.99", tag: undefined },
  { name: "Second Amendment Crew", price: "$54.99", tag: "Limited" },
  { name: "Patriot Patch Jacket", price: "$89.99", tag: "Premium" },
];

export default function ShopPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-brand-red font-body text-xs tracking-[0.25em] uppercase font-semibold">
              The Collection
            </span>
            <h1 className="mt-3 text-5xl sm:text-6xl lg:text-7xl font-display text-brand-white leading-[1.05] tracking-[0.02em]">
              Shop All
            </h1>
            <p className="mt-4 text-brand-gray font-body text-base leading-relaxed tracking-wide max-w-md">
              Premium patriot apparel. Each piece designed to make a statement
              that lasts.
            </p>
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <div className="sticky top-16 lg:top-20 z-30 bg-brand-white/90 backdrop-blur-sm border-b border-brand-black/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <p className="font-body text-sm text-brand-gray tracking-wide">
              Showing <span className="text-brand-black font-semibold">{products.length}</span> products
            </p>
            <div className="flex items-center gap-4">
              <button className="text-xs font-body font-semibold tracking-[0.15em] uppercase text-brand-black/60 hover:text-brand-red transition-colors duration-200 border-b-2 border-brand-red pb-0.5">
                All
              </button>
              <button className="text-xs font-body font-semibold tracking-[0.15em] uppercase text-brand-black/60 hover:text-brand-red transition-colors duration-200">
                New
              </button>
              <button className="text-xs font-body font-semibold tracking-[0.15em] uppercase text-brand-black/60 hover:text-brand-red transition-colors duration-200">
                Bestsellers
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="py-12 lg:py-16 bg-brand-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.name}
                name={product.name}
                price={product.price}
                tag={product.tag}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 lg:py-20 bg-brand-black">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display text-brand-white leading-[1.05] tracking-[0.02em]">
            Don&apos;t Miss a Drop
          </h2>
          <p className="mt-4 text-brand-gray font-body text-sm leading-relaxed tracking-wide">
            New collections drop monthly. Be the first to know.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-5 py-3.5 bg-brand-white/10 border border-brand-gray/20 text-brand-white font-body text-sm placeholder:text-brand-gray/40 focus:outline-none focus:border-brand-red transition-colors duration-200 tracking-wide"
            />
            <button
              type="button"
              className="px-8 py-3.5 bg-brand-red text-brand-white text-sm font-body font-bold tracking-[0.2em] uppercase hover:bg-brand-red/90 transition-all duration-200"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
