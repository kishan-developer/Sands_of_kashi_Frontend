"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full fixed top-0 left-0 z-[120] transition-colors duration-300 ${
        scrolled || open
          ? "bg-black/85 backdrop-blur-md shadow-md"
          : "bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 md:py-3 flex items-center justify-between relative">

        {/* LOGO */}
        <Link href="/" className="z-[130] flex items-center shrink-0">
          <Image src="/logo.png" alt="logo" width={88} height={88} className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto" />
        </Link>

        {/* DESKTOP NAV - Hidden on mobile and tablet, visible on laptop/desktop */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-6">
          <nav className="flex text-base xl:text-lg items-center capitalize space-x-4 xl:space-x-6 text-white font-medium">
            <Link href="/" className="hover:text-[#b5946a] transition-colors font-serif uppercase hover:border-b-2 hover:border-[#b5946a]">Home</Link>
            <Link href="/booking" className="hover:text-[#b5946a] transition-colors font-serif uppercase hover:border-b-2 hover:border-[#b5946a]">Our Rooms</Link>
            <Link href="https://masalamist.in" target="_blank" className="hover:text-[#b5946a] transition-colors font-serif uppercase hover:border-b-2 hover:border-[#b5946a]">Restaurant</Link>
            <Link href="/about" className="hover:text-[#b5946a] transition-colors font-serif uppercase hover:border-b-2 hover:border-[#b5946a]">About</Link>
            <Link href="/blogs" className="hover:text-[#b5946a] transition-colors font-serif uppercase hover:border-b-2 hover:border-[#b5946a]">Blogs</Link>
            <Link href="/contact" className="hover:text-[#b5946a] transition-colors font-serif uppercase hover:border-b-2 hover:border-[#b5946a]">Contact</Link>
          </nav>

          <Link
            href="/booking"
            className="px-4 xl:px-6 py-2 font-serif uppercase bg-[#b5946a] text-white text-sm xl:text-base rounded-md hover:bg-[#705c49] transition shadow-md hover:shadow-lg active:scale-95 whitespace-nowrap"
          >
            Book Your Stay
          </Link>
        </div>

        {/* MOBILE/TABLET MENU BUTTON */}
        <button
          className="lg:hidden z-[130] p-2 text-white hover:text-[#b5946a] transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE/TABLET MENU */}
      {open && (
        <div className="lg:hidden fixed top-0 left-0 right-0 pt-20 sm:pt-22 bg-black/95 backdrop-blur-md border-b border-white/10 px-6 sm:px-8 pb-6 shadow-xl max-h-[90vh] overflow-y-auto animate-slideDown">
          <nav className="flex flex-col space-y-2 text-white mt-2 pt-4 border-t border-white/20 opacity-0 animate-fadeIn">
            <Link href="/" onClick={() => setOpen(false)} className="py-2.5 text-base hover:text-[#b5946a] transition-colors font-serif uppercase">Home</Link>
            <Link href="/rooms" onClick={() => setOpen(false)} className="py-2.5 text-base hover:text-[#b5946a] transition-colors font-serif uppercase">Our Rooms</Link>
            <Link href="https://masalamist.in" target="_blank" onClick={() => setOpen(false)} className="py-2.5 text-base hover:text-[#b5946a] transition-colors font-serif uppercase">Restaurant</Link>
            <Link href="/about" onClick={() => setOpen(false)} className="py-2.5 text-base hover:text-[#b5946a] transition-colors font-serif uppercase">About</Link>
            <Link href="/blogs" onClick={() => setOpen(false)} className="py-2.5 text-base hover:text-[#b5946a] transition-colors font-serif uppercase">Blogs</Link>
            <Link href="/contact" onClick={() => setOpen(false)} className="py-2.5 text-base hover:text-[#b5946a] transition-colors font-serif uppercase">Contact</Link>
          </nav>

          <Link
            href="/booking"
            onClick={() => setOpen(false)}
            className="block w-full text-center mt-5 px-6 py-3 bg-[#b5946a] font-serif uppercase text-white text-sm sm:text-base rounded-md hover:bg-[#705c49] transition shadow-md hover:shadow-lg active:scale-95 opacity-0 animate-fadeIn"
          >
            Book Your Stay
          </Link>
        </div>
      )}
    </header>
  );
}