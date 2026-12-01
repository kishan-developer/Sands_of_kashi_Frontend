import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const AboutSection = () => {
  return (
    <section className="py-14 sm:py-16 md:py-20 px-4 sm:px-6 max-w-7xl mx-auto mt-0 md:mt-10 lg:mt-16 bg-[#FFFFFF]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 lg:gap-16 items-center">

        {/* Left Side: Overlapping Images */}
        <div className="relative h-[340px] sm:h-[440px] md:h-[520px] lg:h-[580px] w-full max-w-xl mx-auto lg:max-w-none">
          {/* Main Large Image */}
          <div className="absolute left-0 top-0 w-[85%] h-[86%] sm:h-[88%] rounded-2xl overflow-hidden border-4 sm:border-8 border-white shadow-xl z-10">
            <Image
              src="https://res.cloudinary.com/drmpv5vne/image/upload/v1783764977/DSC_0356_uqafdc.jpg"
              alt="Reseption_area"
              width={800}
              height={600}
              className="object-cover w-full h-full"
            />
          </div>

          {/* Bottom-Right Overlapping Image */}
          <div className="absolute right-0 bottom-0 w-[44%] sm:w-[42%] h-[42%] sm:h-[40%] rounded-2xl overflow-hidden border-4 sm:border-8 border-white shadow-2xl z-20">
            <Image
              src="https://res.cloudinary.com/drmpv5vne/image/upload/v1783764978/hotel_front_m9mphh.jpg"
              alt="hotel_front_look"
              width={400}
              height={300}
              className="object-cover h-full w-full"
            />
          </div>

          {/* Experience Badge */}
          <div className="absolute left-2 sm:left-4 lg:-left-5 bottom-4 sm:bottom-8 bg-white p-3 sm:p-4 md:p-6 rounded-xl shadow-2xl z-30 flex items-center gap-3 sm:gap-4 animate-bounce-slow max-w-[230px] sm:max-w-none">
            <div className="bg-[#fdf8f3] p-2 sm:p-3 rounded-lg shrink-0">
              {/* Replace with your specific SVG icon */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-[#b5946a] rounded-full flex items-center justify-center text-[#b5946a] text-xs sm:text-base font-bold">
                10+
              </div>
            </div>
            <div>
              {/* <p className="text-2xl font-bold text-gray-800">10+</p> */}
              <p className="text-xs sm:text-sm text-gray-500 sm:whitespace-nowrap leading-snug">Years Experience Staff</p>
            </div>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="space-y-5 sm:space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-[1px] w-8 bg-[#b5946a]" />
            <span className="text-[#b5946a] font-medium tracking-wide uppercase text-xs sm:text-sm">
              About Us
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-900 leading-tight">
            Welcome To Our <br />
            Sands Of Kashi Hotel &amp; Resort
          </h1>

          <p className="text-gray-500 leading-relaxed text-sm sm:text-base lg:max-w-xl">
            A proud unit of Coral Group, Hotel Sands of Kashi offers the perfect blend of Varanasi&apos;s timeless heritage and modern hospitality. Designed for both business and leisure travelers, our hotel provides a comfortable and memorable stay with warm service and contemporary amenities.
          </p>

          <p className="text-gray-500 leading-relaxed text-sm sm:text-base lg:max-w-xl">
            Experience thoughtfully designed accommodations, exceptional dining at our in-house restaurant and personalized hospitality that reflects the spirit of Kashi. Whether you&apos;re visiting for business, celebrations, or a spiritual journey, Hotel Sands of Kashi ensures every moment is comfortable, convenient, and memorable.
          </p>

          <div className="pt-1">
            <Link
              href="/about"
              className="inline-block bg-[#b5946a] hover:bg-[#a3835a] text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-md transition-all text-sm sm:text-base font-medium shadow-lg hover:shadow-xl active:scale-95"
            >
              Learn More
            </Link>
          </div>

          <div className="pt-2 sm:pt-4">
            <div className="text-3xl sm:text-4xl font-serif italic text-[#c5a37f] opacity-80">
              Sands Of Kashi
            </div>
          </div>

        </div>
      </div>

      {/* <BookingBar /> */}
    </section>
  );
};

export default AboutSection;