import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-brand-gray/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <span className="text-2xl font-display tracking-[0.15em] text-brand-white">
                TRIGGERED
              </span>{" "}
              <span className="text-2xl font-display tracking-[0.15em] text-brand-red">
                APPAREL
              </span>
            </Link>
            <p className="mt-3 text-brand-gray font-body text-sm tracking-wide">
              Say It. Wear It. Mean It.
            </p>
            <p className="mt-1 text-brand-gray/60 font-body text-xs tracking-wide">
              EST. 2026
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-brand-white font-display text-sm tracking-[0.2em] mb-4">
              Navigate
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/shop", label: "Shop" },
                { href: "/about", label: "About" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-gray font-body text-sm hover:text-brand-red transition-colors duration-200 tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Info */}
          <div>
            <h3 className="text-brand-white font-display text-sm tracking-[0.2em] mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5">
              <li className="text-brand-gray font-body text-sm tracking-wide">
                support@triggeredapparel.com
              </li>
              <li className="text-brand-gray font-body text-sm tracking-wide">
                1-800-TRIGGERED
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-brand-gray/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-gray/50 font-body text-xs tracking-wide">
            &copy; {new Date().getFullYear()} Triggered Apparel. All rights reserved.
          </p>
          <p className="text-brand-gray/50 font-body text-xs tracking-wide">
            Made in the USA.
          </p>
        </div>
      </div>
    </footer>
  );
}
