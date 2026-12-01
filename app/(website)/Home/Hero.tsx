
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import BookingModal from "../Components/BookingModal";
import { MoveLeft, MoveRight } from "lucide-react";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const images = [
    // "./photo/DSC_0360.JPG",
    "https://res.cloudinary.com/drmpv5vne/image/upload/v1783764978/DSC_0360_gdf7ab.jpg",
    "https://res.cloudinary.com/drmpv5vne/image/upload/v1783765318/DSC_0252_ytc4df.jpg",
    "https://res.cloudinary.com/drmpv5vne/image/upload/v1783764974/DSC_0288_ph0phq.jpg"
  ];
  const [current, setCurrent] = useState(0);

  const handleBookNow = () => {
    setIsModalOpen(true);
  };

  const nextSlide = useCallback(() =>
    setCurrent((prev) => (prev + 1) % images.length), [images.length]);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000); // Auto-slide every 4s
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative min-h-[100svh] md:h-screen flex flex-col justify-center items-center text-white overflow-hidden">

      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        {images.map((img, index) => (
          <Image
            key={index}
            src={img}
            alt="Hero background"
            fill
            priority={index === 0}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out
            ${index === current ? "opacity-100" : "opacity-0"}`}
          />
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Left Button */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden md:flex items-center justify-center absolute left-4 lg:left-10 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/80 text-white p-3 lg:p-4 rounded-full backdrop-blur-md transition cursor-pointer"
      >
        <MoveLeft className="w-5 h-5 lg:w-6 lg:h-6" />
      </button>

      {/* Right Button */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden md:flex items-center justify-center absolute right-4 lg:right-10 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/80 text-white p-3 lg:p-4 rounded-full backdrop-blur-md transition cursor-pointer"
      >
        <MoveRight className="w-5 h-5 lg:w-6 lg:h-6" />
      </button>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-5 sm:px-8 md:px-16 max-w-4xl mx-auto pt-20 pb-12 md:pt-16 md:pb-0">

        {/* Top Decorative Line */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3 sm:mb-4">
          <div className="h-[1px] w-6 sm:w-8 bg-white/60 shrink-0" />
          <span className="uppercase tracking-[0.2em] sm:tracking-[0.3em] text-xs sm:text-sm font-light">
            Welcome to Our Hotel
          </span>
          <div className="h-[1px] w-6 sm:w-8 bg-white/60 shrink-0" />
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-3 sm:mb-4 leading-tight">
          Experience Pure Comfort
        </h1>

        {/* Sub Text */}
        <p className="text-sm sm:text-base md:text-lg font-light max-w-2xl mx-auto mb-6 sm:mb-8 opacity-90 leading-relaxed">
          Experience pure comfort at Sands of Kashi Hotel, where elegant rooms, warm hospitality, and a peaceful ambience create a perfect stay.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 md:gap-8">
          <button
            onClick={handleBookNow}
            className="w-full sm:w-auto bg-[#b5946a] hover:bg-[#a3835a] transition-colors px-6 sm:px-8 py-3.5 sm:py-4 rounded-sm text-xs sm:text-sm uppercase tracking-widest font-medium cursor-pointer"
          >
            Book Your Stay
          </button>

          <Link
            href="/contact"
            className="w-full sm:w-auto text-center bg-[#b5946a] hover:bg-[#a3835a] transition-colors px-6 sm:px-8 py-3.5 sm:py-4 rounded-sm text-xs sm:text-sm uppercase tracking-widest font-medium"
          >
            Contact Now
          </Link>
        </div>
      </div>

      {/* Slide Indicators (helpful on mobile & tablet) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current ? "w-8 bg-[#b5946a]" : "w-2 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>

      {/* Booking Bar */}
      {/* <BookingBar /> */}
      
      {/* Booking Modal */}
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};

export default Hero;
