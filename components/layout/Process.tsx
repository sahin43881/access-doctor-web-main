"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import Image from "next/image";

import Step1Img from "@/public/how-it-works/Banner1.jpg";
import Step2Img from "@/public/how-it-works/Banner1 (1).jpg";
import Step3Img from "@/public/how-it-works/Banner1 (2).jpg";

type Step = { id: number; title: string; desc: string };
interface ProcessItem {
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    id: 1,
    title: "Request the treatment",
    desc: "On our website, you’ll find more information about the wide variety of conditions, infections and ailments that we offer treatment for. You can read more about these conditions (and the medicines that treat them) before completing an ailment-based consultation.﻿",
  },
  {
    id: 2,
    title: "Complete a consultation",
    desc: "After your consultation has been approved, you will receive a notification and will be able to view the selection of treatments that the prescriber has deemed appropriate for you. From there, you can select the brand, strength and quantity that you’d like to purchase.",
  },
  {
    id: 3,
    title: "Receive your delivery",
    desc: "Once you’ve selected and purchased your chosen treatment, and it has been approved by our prescribers, it will be prepared and dispatched by our registered pharmacy team. We offer a variety of delivery options with Royal Mail that you will be able to select from at the checkout.",
  },
];

const stepExtraItems: Record<number, ProcessItem[]> = {
  1: [
    {
      title: "Authentic treatments",
      description: "All of our medications are 100% genuine, licensed and sourced in the UK and effective at delivering results. You will usually need to select the strength and pack size on the medicine that you want.",
    },
    {
      title: "Leading brands stocked",
      description: "If you have a particular brand that works well for you, you’re likely to find it at Access Doctor. We stock a number of leading household names, as well as cost-effective generic versions.﻿﻿",
    },
  ],
  2: [
    { title: "Quick and easy", description: "﻿﻿Our online consultation is a short medical questionnaire that is easy to understand and quick to complete. The questions are similar to those that would be asked at a GP appointment, such as about your medical history and the condition you are looking to treat." },
    {
      title: "Helpful prescribers",
      description: "﻿﻿An independent prescriber registered with the General Pharmaceutical Council (GPhC) will review your consultation as soon as possible and you will be notified once the review is complete.",
    },
  ],
  3: [
    {
      title: "Flexible delivery",
      description: "Whether you want to utilise our free postage option or pay a little more to ensure you get the required medication the very next day, there are a number of different choices.",
    },
    {
      title: "Discreet packaging",
      description: "To ensure a discreet and private service, our packaging does not bear our logo or any other clue to its contents.",
    },
  ],
};

const stepImages: Record<number, any> = {
  1: Step1Img,
  2: Step2Img,
  3: Step3Img,
};

export default function Process() {
  const [colorHeight, setColorHeight] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const totalHeight = rect.height;
      const windowHeight = window.innerHeight;

      let percent = ((windowHeight - rect.top) / totalHeight) * 100;
      setColorHeight(Math.min(Math.max(percent, 0), 100));
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section className="bg-white pt-20" ref={containerRef}>
      <div className="mx-auto max-w-6xl px-6 relative">
        {/* LINE */}
        <div className="absolute left-[80px] -translate-x-1/2 top-0 bottom-0 w-[1px] bg-slate-200 hidden md:block">
          <div
            className="bg-emerald-500 transition-all duration-300"
            style={{ height: `${colorHeight}%` }}
          />
        </div>

        <div className="space-y-24 mt-4">
          {steps.map((step) => {
            const extraItems = stepExtraItems[step.id] || [];
            const stepImage = stepImages[step.id];

            return (
              <div
                key={step.id}
                className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-12 items-start"
              >
                {/* md */}
                <div className="hidden md:flex justify-center">
                  <div
                    className={`h-12 w-12 rounded-full flex items-center justify-center font-bold transition-all
                    ${
                      colorHeight >= (step.id / steps.length) * 100
                        ? "bg-emerald-500 text-white scale-110"
                        : "bg-slate-300 text-slate-600"
                    }`}
                  >
                    {step.id}
                  </div>
                </div>

                {/* BLOCK */}
                <div className="pb-12">
                  {/* MOBILE IMAGE */}
                  <div className="md:hidden mb-12 flex justify-center">
                    <div className="relative w-64 h-64">
                      <div className="absolute -bottom-3 -right-3 w-full h-full bg-emerald-50 rounded-2xl" />

                      {/* main */}
                      <Image
                        src={stepImage}
                        alt={`Step ${step.id}`}
                        className="relative rounded-2xl object-cover w-full h-full object-center"
                      />
                    </div>
                  </div>

                  {/* CONTENT  */}
                  <div className="grid md:grid-cols-[1fr_360px] gap-30 items-start">
                    {/* TEXT */}
                    <div>
                      <h3 className="text-2xl md:text-3xl font-semibold">
                        {step.title}
                      </h3>

                      <p className="mt-4 max-w-xl text-slate-600 leading-relaxed">
                        {step.desc}
                      </p>

                      <div className="mt-8 space-y-8">
                        {extraItems.map((item, index) => (
                          <div key={index} className="flex gap-6 items-start">
                            <div className="flex-shrink-0 mt-1">
                              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-200 bg-blue-50">
                                <Check className="h-6 w-6 text-blue-500" />
                              </div>
                            </div>

                            <div className="flex-1">
                              <h4 className="text-lg md:text-xl font-semibold mb-1">
                                {item.title}
                              </h4>
                              <p className="text-base text-slate-600 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* DESKTOP IMAGE */}
                    <div className="hidden md:flex justify-end">
                      <div className="relative w-full max-w-sm">
                        <div className="absolute -bottom-4 -right-4 w-full h-full bg-emerald-50 rounded-2xl" />
                        <Image
                          src={stepImage}
                          alt={`Step ${step.id}`}
                          className="relative rounded-2xl object-cover w-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
