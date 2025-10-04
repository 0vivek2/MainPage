"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const slides = [
  { src: "/travel1.jpg", title: "Explore the Mountains", subtitle: "Find peace in nature's heights" },
  { src: "/travel2.jpg", title: "Relax by the Beaches", subtitle: "Sun, sand, and serenity await" },
  { src: "/travel3.jpg", title: "Discover New Cities", subtitle: "Uncover hidden urban gems" },
  { src: "/travel4.jpg", title: "Adventure Awaits", subtitle: "Make memories that last forever" },
];

export default function LandingPage() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Go to next slide
  const nextSlide = () => {
    setCurrent((prev) => prev + 1);
    setIsTransitioning(true);
  };

  // Infinite forward auto-slide
  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      nextSlide();
    }, 4000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [current]);

  // When we reach duplicate last slide, instantly reset without animation
  useEffect(() => {
    if (current === slides.length) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setCurrent(0);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [current]);

  // Extended slides array for infinite forward loop
  const displaySlides = [...slides, slides[0]];

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Slides container */}
      <div
        className={`flex h-full ${isTransitioning ? "transition-transform duration-[1200ms] ease-in-out" : ""}`}
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {displaySlides.map((slide, i) => (
          <div key={i} className="relative w-screen h-screen flex-shrink-0">
            <Image src={slide.src} alt={slide.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-black/40 z-10" />
          </div>
        ))}
      </div>

      {/* Tagline (Left Center) */}
      <div className="absolute top-1/2 left-[8%] -translate-y-1/2 max-w-[45%] text-white z-20 drop-shadow-[2px_2px_10px_rgba(0,0,0,0.85)]">
        <h1 className="text-[3.2rem] font-extrabold mb-[14px] leading-[1.2] text-white">
          {slides[current % slides.length].title}
        </h1>
        <p className="text-[1.4rem] mb-[25px] opacity-95 text-white">
          {slides[current % slides.length].subtitle}
        </p>
        <button className="px-12 py-4 rounded-full bg-[#3b82f6] text-white font-bold text-xl transition-all duration-300 ease-in-out hover:bg-[#2563EB] hover:scale-110 shadow-2xl">
          Explore Now
        </button>
      </div>

      {/* Pagination dots (bottom center) */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-5 h-5 rounded-full transition-all duration-300 ${
              current % slides.length === i
                ? "bg-[#3b82f6] scale-125 shadow-lg"
                : "bg-white/70 hover:bg-white"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
