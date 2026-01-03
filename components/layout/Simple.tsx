"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import CradImage from "../../public/Simple/Banner1 (1).svg";
import CradImage2 from "../../public/Banner1.svg";
import CradImage3 from "../../public/Simple/Banner1 (2).svg";
import Card from "./Card";

interface CardType {
  id: number;
  title: string;
  desc: string;
  img: any;
  bg: string;
}

const cards: CardType[] = [
  { id: 1, title: "Order your treatment", desc: "Sign up on our website, request the treatment and place your order.", img: CradImage, bg: "bg-blue-50" },
  { id: 2, title: "Our prescribers approve", desc: "One of our qualified prescribers will check your medical details.", img: CradImage2, bg: "bg-green-50" },
  { id: 3, title: "Receive your medicine", desc: "Receive your essential medication to your door next day.*", img: CradImage3, bg: "bg-pink-50" },
];

const Simple = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [dragging, setDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const onDragStart = (x: number) => {
    setDragging(true);
    setDragStart(x);
  };

  const onDragEnd = (x: number) => {
    if (!dragging) return;
    setDragging(false);
    const diff = dragStart - x;
    if (diff > 30) setCurrentIndex((prev) => (prev + 1) % cards.length); // swipe left
    else if (diff < -30) setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length); // swipe right
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-center text-[40px] font-bold mb-15">
        It just works. <span className="text-teal-500">Simple.</span>
      </h2>

      {isMobile ? (
        <>
          <div
            ref={sliderRef}
            className="overflow-hidden cursor-grab"
            onMouseDown={(e) => onDragStart(e.clientX)}
            onMouseUp={(e) => onDragEnd(e.clientX)}
            onMouseLeave={(e) => dragging && onDragEnd(e.clientX)}
            onTouchStart={(e) => onDragStart(e.touches[0].clientX)}
            onTouchEnd={(e) => onDragEnd(e.changedTouches[0].clientX)}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {cards.map((card) => (
                <div key={card.id} className="flex-shrink-0 w-full flex flex-col items-center gap-4 px-4">
                  <div className={`h-36 w-36 rounded-xl flex items-center justify-center ${card.bg}`}>
                    <Image src={card.img} alt={card.title} />
                  </div>
                  <h3 className="font-semibold mt-5 text-[23px] text-center">{card.title}</h3>
                  <p className="text-sm font-medium text-gray-600 max-w-xs text-center">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dot */}
          <div className="flex justify-center mt-4 gap-2">
            {cards.map((_, idx) => (
              <span
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 w-2 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx ? "bg-teal-500 w-4" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="grid gap-10 md:grid-cols-3 text-center">
          {cards.map((card) => (
            <div key={card.id} className="flex flex-col items-center gap-4">
              <div className={`h-36 w-36 rounded-xl flex items-center justify-center ${card.bg}`}>
                <Image src={card.img} alt={card.title} />
              </div>
              <h3 className="font-semibold mt-5 text-[23px]">{card.title}</h3>
              <p className="text-sm font-medium text-gray-600 max-w-xs">{card.desc}</p>
            </div>
          ))}
        </div>
      )}

      <p className="text-center text-xs text-gray-400 mt-10">
        * Receive your treatment next day when you place your order before 3pm and select a next day service.
      </p>
      <Card />
    </section>
  );
};

export default Simple;
