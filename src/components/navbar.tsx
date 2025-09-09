"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Rocket, Menu, X, Phone } from "lucide-react";

const NAV_ITEMS = [
  { href: "#features", label: "Layanan" },
  { href: "#testimonials", label: "Testimoni" },
  { href: "#pricing", label: "Harga" },
  { href: "#cta", label: "Konsultasi" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 glass-dark transition-all duration-300 ${
        scrolled ? "shadow-lg" : "shadow-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-2 transition-transform hover:scale-105">
          <Rocket className="h-6 w-6 text-white transition-transform group-hover:rotate-12" />
          <div className="flex flex-col leading-tight">
            <span className="text-base font-extrabold text-white transition-colors group-hover:text-gray-200">
              NextSite
            </span>
            <span className="text-[10px] tracking-wide text-gray-400 transition-colors group-hover:text-gray-300">
              Web Agency
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-2 md:flex lg:gap-4">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative rounded-md px-3 py-1.5 text-sm text-gray-200 transition-all duration-300 hover:text-white hover:scale-105 after:absolute after:left-3 after:right-3 after:-bottom-[2px] after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-white/60 after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center md:flex">
          <a
            href="https://wa.me/6285780520587?text=Halo%20NextSite,%20saya%20ingin%20konsultasi%20pembuatan%20website"
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-105"
          >
            <Phone className="h-4 w-4" /> Chat WhatsApp
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-gray-200 transition-all duration-300 hover:bg-white/10 hover:text-white md:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile panel */}
      {open && (
        <div className="border-t border-white/10 bg-black/70 md:hidden animate-float-y">
          <div className="mx-auto max-w-7xl space-y-1.5 px-4 py-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm text-gray-200 transition-all duration-300 hover:scale-105 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://wa.me/6285780520587?text=Halo%20NextSite,%20saya%20ingin%20konsultasi%20pembuatan%20website"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 block w-full rounded-lg px-3 py-2 text-center text-sm font-medium transition-all duration-300 hover:scale-105"
            >
              Chat WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}