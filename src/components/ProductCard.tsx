import Link from "next/link";

interface ProductCardProps {
  name: string;
  price: string;
  tag?: string;
}

export default function ProductCard({ name, price, tag }: ProductCardProps) {
  return (
    <Link
      href="/shop"
      className="group block bg-brand-white border border-brand-black/10 hover:border-brand-red/30 transition-all duration-300"
    >
      {/* Image placeholder */}
      <div className="relative aspect-[4/5] bg-brand-black overflow-hidden">
        {/* Placeholder design */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto border-2 border-brand-white/20 flex items-center justify-center">
              <span className="text-brand-white/30 font-display text-2xl">TA</span>
            </div>
          </div>
        </div>

        {/* Tag */}
        {tag && (
          <div className="absolute top-3 left-3 bg-brand-red text-brand-white text-[10px] font-body font-bold tracking-[0.15em] uppercase px-3 py-1">
            {tag}
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-brand-red/0 group-hover:bg-brand-red/20 transition-all duration-300 flex items-end">
          <div className="w-full p-4 bg-gradient-to-t from-brand-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-brand-white font-body text-xs tracking-[0.15em] uppercase font-semibold">
              Quick View →
            </span>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-display text-lg tracking-[0.05em] text-brand-black group-hover:text-brand-red transition-colors duration-200">
          {name}
        </h3>
        <p className="mt-1 font-body text-sm text-brand-gray tracking-wide">
          {price}
        </p>
      </div>
    </Link>
  );
}
