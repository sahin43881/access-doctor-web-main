import type { Metadata } from "next";
import Image from "next/image";
import Banner from "@/public/how-it-works/Banner1.png";
import Process from "@/components/layout/Process";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Learn how Access Doctor works - simple steps to get your prescriptions delivered",
};

export default function HowItWorksPage() {
  return (
    <section>

      {/* (sm)  */}
      <div className="md:hidden">
        <div className="w-full h-[150px] overflow-hidden">
          <Image
            src={Banner}
            alt="How it works"
            className="w-full h-full object-left object-center scale-110"
          />
          
        </div>

        {/* CONTENT*/}
        <div className="bg-[#051C34] py-8 px-4">
          <h2 className="text-3xl font-bold text-white mb-3">
            How it works
          </h2>

          <p className="text-sm text-white leading-relaxed">
            No more waiting for GP appointments. No more trips to the pharmacy.
            We offer the same professional service, and the same genuine
            medications, conveniently delivered to your door.
          </p>
        </div>
      </div>

      {/*  DESKTOP  */}
      <div className="relative hidden md:flex w-full min-h-[380px] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src={Banner}
            alt="A-Z of Treatments"
            fill
            priority
            className="object-cover object-right"
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl text-black">
            <h2 className="text-3xl sm:text-4xl md:text-[40px] font-bold mb-4">
              How it works
            </h2>

            <p className="text-sm sm:text-base text-black leading-relaxed">
              No more waiting for GP appointments. No more trips to the
              pharmacy. We offer the same professional service, and the same
              genuine medications, conveniently delivered to your door.
            </p>
          </div>
        </div>
      </div>

      <Process />
    </section>
  );
}
