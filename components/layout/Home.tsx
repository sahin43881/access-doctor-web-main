import React from "react";
import Image from "next/image";
import Baner from "../../public/Banner.png";
import { FaHeartPulse } from "react-icons/fa6";
import Link from "next/link";

const Home = () => {
  return (
    <section className="relative w-full md:min-h-[760px] min-h-[800px] flex md:pt-2 pt-12 md:items-center">
  {/* Background Banner */}
  <div className="absolute inset-0 -z-10">
    <Image
      src={Baner}
      alt="Online Pharmacy Banner"
      fill
      priority
      className="object-cover object-center"
    />
  </div>

  {/* Content */}
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
    <div className="max-w-xl flex flex-col sm:flex-col md:flex-col gap-4">

      {/* Paragraph  */}
      <p className="md:text-[16px] text-[17px] text-foreground/80 max-w-md mb-2 order-1 md:order-2">
        Access Doctor is here to help you take control of your own health
        without visiting your local pharmacy or GP, with 100% discretion.
      </p>

      {/* Heading */}
      <h1 className="text-[40px] sm:text-4xl md:text-[42px] font-bold leading-tight mb-2 order-2 md:order-1">
        Fully Regulated <br /> Online Pharmacy
      </h1>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2 order-3">
        <Link href="/treatments" className="w-full sm:w-auto rounded-md flex items-center justify-center gap-3 bg-[#031C3A] px-7 py-4 text-[16px] font-medium text-white shadow hover:bg-[#031C3A]/80 transition">
          <FaHeartPulse size={20} />
          View Treatments A-Z
        </Link>

        <Link href="/my-account/?signup" className="w-full sm:w-auto rounded-md flex items-center justify-center border border-black px-7 py-3.5 text-[16px] font-medium hover:bg-[#031C3A] hover:text-white transition">
          Sign up for free
        </Link>
      </div>
    </div>
  </div>
</section>

  );
};

export default Home;
