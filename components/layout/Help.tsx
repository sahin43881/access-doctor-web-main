"use client";

import Image from "next/image";
import firstCradImg from "@/public/Help/Banner1 (1).svg";
import firstCradImg2 from "@/public/Help/Banner1 (2).svg";
import secondCardImg from "@/public/Help/Banner1 (3).svg";
import thirdCardImg from "@/public/Help/Banner1 (4).svg";
import fourthCardImg from "@/public/Help/Banner1 (5).svg";
import fifthCardImg from "@/public/Help/Banner1 (6).svg";

const Help = () => {
  const cards = [
    {
      title: "Men’s Health",
      items: ["Erectile Dysfunction", "Hair Loss", "Premature Ejaculation"],
      img: firstCradImg,
    },
    {
      title: "Women’s Health",
      items: ["Contraceptives", "Cystitis", "HRT"],
      img: firstCradImg2,
    },
    {
      title: "Sexual Health",
      items: ["Chlamydia", "Genital Herpes", "Genital Warts"],
      img: secondCardImg,
    },
    {
      title: "Chronic Conditions",
      items: ["Asthma", "High Cholesterol"],
      img: thirdCardImg,
    },
    {
      title: "General Health",
      items: ["Acne", "Allergies & Hay fever", "Weight Loss"],
      img: fourthCardImg,
    },
    {
      title: "Travel Health",
      items: ["Jet Lag", "Malaria", "Motion Sickness"],
      img: fifthCardImg,
    },
  ];

  return (
    <section className="w-full bg-[#f6f9fc] py-16">
      <h2 className="text-3xl md:text-[43px] font-bold text-center mb-12">
        How can we help you today?
      </h2>

      <div className="max-w-6xl mx-auto grid gap-8 px-4 md:grid-cols-3">
        {cards.map((card, i) => (
          <div
            key={i}
            className="relative bg-white rounded-2xl p-8 shadow-md 
                       transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 overflow-hidden"
          >
            <h3 className="text-[23px] font-semibold mb-4">{card.title}</h3>

            <ul className="space-y-2 mb-6 text-[16px] text-black font-medium">
              {card.items.map((item, idx) => (
                <li key={idx} className="flex items-center gap-1">
                  {item} <span className="text-[#878D96]">→</span>
                </li>
              ))}
            </ul>

            <button className="flex items-center gap-2 bg-[#e9f1ff] px-4 py-2 rounded-md text-sm font-medium">
              <span>➕</span> View all
            </button>

            {/* Image */}
            {card.img && (
              <div className="absolute -bottom-8 -right-8 w-40 h-40 md:w-52 md:h-52 ">
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  style={{ objectFit: "contain" }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Help;
