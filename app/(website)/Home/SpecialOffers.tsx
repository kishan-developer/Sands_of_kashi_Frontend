"use client";

import { CheckCircle2 } from "lucide-react";
import { useState } from 'react';
import Image from 'next/image';
import BookingModal from '../Components/BookingModal';

// 1. Define the Interface for an Offer
interface Offer {
  title: string;
  price: string;
  image: string;
  features: string[];
  isLarge?: boolean;
}

const offers: Offer[] = [
  {
    title: "Royal Suite Room",
    image: "https://res.cloudinary.com/drmpv5vne/image/upload/v1783765570/DSC_0222_kzr40q.jpg",
    price: "₹5500.00",
    features: [
      "Healthy breakfast and lunch",
      "Access to all Service",
    ],
    isLarge: true,
  },
  {
    title: "Standard Room",
    image: "https://res.cloudinary.com/drmpv5vne/image/upload/v1783765559/DSC_0262_yfggis.jpg",
    price: "₹3500.00",
    features: [
      "15% off on family suites",
      "Free meals for kids under 12",
      "Complimentary tickets",
      "The local amusement park",
    ],
    isLarge: false,
  },
  {
    title: "Executive Room",
    image: "https://res.cloudinary.com/drmpv5vne/image/upload/v1783765559/DSC_0282_tde5ty.jpg",
    price: "₹4500.00",
    features: [
      "Healthy breakfast and lunch",
      "Access to all Service",
    ],
    isLarge: false,
  },

];

export default function SpecialOffers() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState('');

  const handleBookNow = (roomTitle: string) => {
    setSelectedRoom(roomTitle);
    setIsModalOpen(true);
  };

  const largeOffer = offers.find((o) => o.isLarge);
  const smallOffers = offers.filter((o) => !o.isLarge);

  return (
    <section className="py-14 sm:py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3 sm:mb-4">
            <span className="w-8 sm:w-12 h-[1px] bg-[#c5a37f]"></span>
            <p className="text-[#c5a37f] font-medium uppercase tracking-[0.2em] text-xs sm:text-sm">
              Special Offer
            </p>
            <span className="w-8 sm:w-12 h-[1px] bg-[#c5a37f]"></span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#1a1a1a]">
            Special Offer
          </h1>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">

          {/* Left Side: Large Vertical Card */}
          {largeOffer && (
            <div className="flex flex-col h-full bg-[#1a1a1a] rounded-xl overflow-hidden group">
              <div className="relative h-[240px] sm:h-[320px] md:h-[380px] lg:min-h-[340px] lg:flex-1 overflow-hidden">
                <Image
                  src={largeOffer.image}
                  alt={largeOffer.title}
                  fill
                  className="object-cover h-full w-full group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 sm:p-8 lg:p-10 text-white">
                <h3 className="text-xl sm:text-2xl font-serif mb-4 sm:mb-6">{largeOffer.title}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-6 sm:gap-x-8 mb-6 sm:mb-8">
                  {largeOffer.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2.5 sm:gap-3 text-gray-300 text-sm">
                      <CheckCircle2 size={16} className="text-[#c5a37f] shrink-0" />
                      <span className="leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>
                <p className="text-2xl sm:text-3xl text-[#c5a37f] mb-5 sm:mb-6">{largeOffer.price}</p>
                <button
                  onClick={() => handleBookNow(largeOffer.title)}
                  className="w-full sm:w-auto bg-[#c5a37f] text-white py-3 px-6 rounded-lg text-sm sm:text-base font-semibold hover:bg-[#a3835a] transition-colors cursor-pointer"
                >
                  Book Your Stay
                </button>
              </div>
            </div>
          )}

          {/* Right Side: Two Horizontal Stacked Cards */}
          <div className="flex flex-col gap-6 sm:gap-8">
            {smallOffers.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row bg-[#1a1a1a] rounded-xl overflow-hidden group sm:min-h-[260px] lg:min-h-[280px] flex-1"
              >
                <div className="relative w-full sm:w-2/5 md:w-1/2 h-[220px] sm:h-auto overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover h-full w-full group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-6 sm:p-6 lg:p-8 sm:w-3/5 md:w-1/2 flex flex-col justify-center">
                  <h3 className="text-xl sm:text-2xl font-serif text-white mb-3 sm:mb-4">{item.title}</h3>
                  <div className="space-y-2.5 sm:space-y-3 mb-5 sm:mb-6">
                    {item.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                        <CheckCircle2 size={15} className="text-[#c5a37f] shrink-0 mt-0.5" />
                        <span className="leading-snug">{f}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xl sm:text-2xl text-[#c5a37f] mb-4">{item.price}</p>
                  <button
                    onClick={() => handleBookNow(item.title)}
                    className="w-full sm:w-auto bg-[#c5a37f] text-white py-3 px-6 rounded-lg text-sm sm:text-base font-semibold hover:bg-[#a3835a] transition-colors cursor-pointer"
                  >
                    Book Your Stay
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
      
      {/* Booking Modal */}
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        placeName={selectedRoom}
      />
    </section>
  );
}