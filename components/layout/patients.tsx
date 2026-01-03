"use client";

import React, { useState, useRef, useEffect } from "react";
import { Star } from "lucide-react";
import Rated from "./Rated";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  text: string;
  date: string;
  rating: number;
  bgColor: string;
}

const testimonials: Testimonial[] = [
  { id: 1, name: "John", title: "Highly recommended", text: "Excellent service", date: "23rd December 2025", rating: 5, bgColor: "bg-blue-100" },
  { id: 2, name: "Lydia", title: "Highly recommended", text: "Very easy website and able to navigate.", date: "10th December 2025", rating: 5, bgColor: "bg-green-100" },
  { id: 3, name: "Anonymous", title: "Highly recommended", text: "Very convenient and fast delivery", date: "2nd December 2025", rating: 5, bgColor: "bg-pink-100" },
  { id: 4, name: "Anonymous", title: "Highly recommended", text: "I had run out of these tablets and needed them quickly.", date: "28th November 2025", rating: 5, bgColor: "bg-emerald-100" },
  { id: 5, name: "Ashok", title: "Highly recommended", text: "Wonder efficient service greatly appreciated.", date: "28th November 2025", rating: 5, bgColor: "bg-blue-100" },
  { id: 6, name: "Mary", title: "Highly recommended", text: "No comment", date: "27th November 2025", rating: 5, bgColor: "bg-green-100" },
  { id: 7, name: "Jane", title: "Highly recommended", text: "Convenient service", date: "26th November 2025", rating: 5, bgColor: "bg-orange-100" },
];

export default function CenteredSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(1);

  const containerRef = useRef<HTMLDivElement>(null);

  
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 768) setVisibleCards(1);        
      else if (w < 1024) setVisibleCards(3);  
      else setVisibleCards(5);                
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(testimonials.length - visibleCards, 0);

  const next = () =>
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : prev));

  const prev = () =>
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));

  
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);

  const startDrag = (x: number) => {
    setIsDragging(true);
    startX.current = x;
  };

  const endDrag = (x: number) => {
    if (!isDragging) return;
    setIsDragging(false);

    const diff = startX.current - x;
    if (Math.abs(diff) > 40) {
      diff > 0 ? next() : prev();
    }
  };

  return (
    <section className="py-16 bg-white">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-[40px] font-bold text-slate-900">
          What our patients say
        </h2>
      </div>

      <div className="relative  mx-auto px-4 overflow-hidden">
        <div
          ref={containerRef}
          className="cursor-grab active:cursor-grabbing select-none"
          onMouseDown={(e) => startDrag(e.clientX)}
          onMouseUp={(e) => endDrag(e.clientX)}
          onMouseLeave={(e) => endDrag(e.clientX)}
          onTouchStart={(e) => startDrag(e.touches[0].clientX)}
          onTouchEnd={(e) => endDrag(e.changedTouches[0].clientX)}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
            }}
          >
            {testimonials.map((t, index) => (
              <div
                key={t.id}
                className="flex-shrink-0 px-3"
                style={{ width: `${100 / visibleCards}%` }}
              >
                <div
                  className={`${t.bgColor} rounded-2xl p-6 h-full flex flex-col justify-between shadow-sm hover:shadow-md transition`}
                  style={{
                    height:
                      visibleCards === 1
                        ? "280px"
                        : index % 2
                        ? "220px"
                        : "250px",
                  }}
                >
                  <div>
                    <h3 className="font-bold text-[20px] text-slate-900 mt-3 mb-2">
                      {t.title}
                    </h3>
                    <p className="text-slate-700 text-[16px] line-clamp-3">
                      {t.text}
                    </p>
                  </div>

                  <div className="">
                    <p className="font-semibold text-[16px]">{t.name}</p>
                    <p className="text-[16px] text-slate-500">{t.date}</p>
                    <div className="flex gap-1 mt-2">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="fill-green-500 text-green-500"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* {Button} */}
      <div className="pt-12">
        <Rated />
      </div>
      <div className="mt-6 flex justify-center">
      <button className="px-3 py-3 rounded-lg transform duration-300 hover:bg-[#2AB3C8] bg-[#ECF4FE]">Read more reviews</button>
      </div>
    </section>
  );
}
