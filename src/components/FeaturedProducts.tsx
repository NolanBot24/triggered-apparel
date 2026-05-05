import ProductCard from "./ProductCard";

const products = [
  { name: "Flag & Freedom Tee", price: "$34.99", tag: "Best Seller" },
  { name: "Don't Tread Hoodie", price: "$59.99", tag: "New" },
  { name: "American Standard Cap", price: "$24.99", tag: undefined },
];

export default function FeaturedProducts() {
  return (
    <section className="py-20 lg:py-28 bg-brand-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="text-brand-red font-body text-xs tracking-[0.25em] uppercase font-semibold">
              Featured
            </span>
            <h2 className="mt-2 text-4xl sm:text-5xl lg:text-6xl font-display text-brand-black leading-[1.05] tracking-[0.02em]">
              Bestsellers
            </h2>
          </div>
          <p className="text-brand-gray font-body text-sm max-w-xs leading-relaxed tracking-wide">
            The gear that started it all. Built tough, made to last, designed to be
            heard.
          </p>
        </div>

        {/* Product grid */}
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

        {/* View all CTA */}
        <div className="mt-12 text-center">
          <a
            href="/shop"
            className="inline-flex items-center gap-2 border-2 border-brand-black px-8 py-3.5 text-brand-black font-body text-sm font-bold tracking-[0.2em] uppercase hover:bg-brand-black hover:text-brand-white transition-all duration-200 group"
          >
            View All Products
            <span className="group-hover:translate-x-1 transition-transform duration-200">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
