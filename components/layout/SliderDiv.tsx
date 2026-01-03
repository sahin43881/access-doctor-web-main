"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

import SliderImg from "@/public/SliderDiv/Banner1 (1).png";
import SliderImg2 from "@/public/SliderDiv/Banner1 (2).png";
import SliderImg3 from "@/public/SliderDiv/Banner1 (3).png";

const slides = [
  {
    id: 1,
    title: "Remote access to your pharmacy and health.",
    quote:
      '"Access Doctor gives you remote access to your pharmacy and health. In this current climate, retaining this access to health services is vital."',
    author: "Cheril Sowell, Nurse",
    bgColor: "bg-blue-100",
    img: SliderImg,
  },
  {
    id: 2,
    title: "Quality care from your home.",
    quote:
      '"Our telehealth service has transformed how I access medical care. It\'s convenient, reliable, and professional."',
    author: "Marcus Johnson, Patient",
    bgColor: "bg-green-100",
    img: SliderImg2,
  },
  {
    id: 3,
    title: "Expert support whenever you need it.",
    quote:
      '"The seamless experience and responsive team make this the best healthcare solution I\'ve used."',
    author: "Sarah Williams, Patient",
    bgColor: "bg-amber-100",
    img: SliderImg3,
  },
];

export default function Slider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="w-full pt-12 bg-white flex justify-center px-5">
      <div className="w-full max-w-4xl">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 text-center lg:text-left">
          <div className="flex-shrink-0 w-full lg:w-96 h-64 lg:h-80 rounded-lg overflow-hidden mx-auto">
            <div
              className={`w-full h-full transition-colors duration-500 flex items-center justify-center ${slides[currentSlide].bgColor}`}
            >
              <Image
                src={slides[currentSlide].img}
                alt={slides[currentSlide].title}
                className="w-full h-full object-contain"
                priority
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 space-y-4 w-full flex flex-col items-center lg:items-start">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
              {slides[currentSlide].title}
            </h2>

            <p className="text-base text-gray-700 italic line-clamp-2">
              {slides[currentSlide].quote}
            </p>

            <p className="text-sm text-gray-500 font-medium">
              {slides[currentSlide].author}
            </p>

            {/* Navigation */}
            <div className="flex gap-3 pt-6 justify-center">
              <button
                onClick={prevSlide}
                className="w-12 h-12 rounded-full border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-50 transition-colors flex items-center justify-center"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={nextSlide}
                className="w-12 h-12 rounded-full border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-50 transition-colors flex items-center justify-center"
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Slide */}
        <div className="flex justify-center gap-2 mt-8">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-cyan-500 w-8"
                  : "bg-gray-300 w-2 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
