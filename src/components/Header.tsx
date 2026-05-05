"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-brand-black/95 backdrop-blur-sm border-b border-brand-gray/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-xl lg:text-2xl font-display tracking-[0.15em] text-brand-white">
              TRIGGERED
            </span>
            <span className="text-xl lg:text-2xl font-display tracking-[0.15em] text-brand-red">
              APPAREL
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-body font-semibold tracking-widest text-brand-white/80 hover:text-brand-red transition-colors duration-200 uppercase"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/shop"
              className="ml-4 px-6 py-2.5 bg-brand-red text-brand-white text-sm font-body font-bold tracking-widest uppercase hover:bg-brand-red/90 transition-all duration-200"
            >
              Shop Now
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-brand-white transition-all duration-300 ${
                mobileOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-brand-white transition-all duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-brand-white transition-all duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-brand-black/98 backdrop-blur-md transition-all duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ top: "64px" }}
      >
        <nav className="flex flex-col items-center justify-center gap-8 h-full">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl font-display tracking-[0.1em] text-brand-white/80 hover:text-brand-red transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/shop"
            onClick={() => setMobileOpen(false)}
            className="mt-4 px-10 py-3 bg-brand-red text-brand-white text-lg font-display tracking-widest uppercase hover:bg-brand-red/90 transition-all duration-200"
          >
            Shop Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
