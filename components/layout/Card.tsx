"use client";

import Image from "next/image";
import bgImage from "../../public/Simple/Banner1.svg";
import bgImage2 from "../../public/Simple/Banner1 (2).svg";
import Link from "next/link";

const Card = () => {
  return (
    <section className="w-full py-16">
      <div className="max-w-6xl mx-auto px-4 grid gap-10 md:grid-cols-2">
        {/* Card 1 */}
        <div className="relative rounded-2xl bg-[#2ab5c4] text-black p-10 md:p-12 min-h-72 shadow-2xl">
          <h3 className="text-[21px] font-semibold mb-20  leading-tight">
            All of our treatments are delivered<br />
            to your door next day.
          </h3>

          <Link href="/treatments" className="underline  text-[16px]">
            Browse all treatments A–Z
          </Link>

          <div className="absolute bottom-0 right-0 h-44 w-44 opacity-80">
            {/* image  */}
            <Image
            width={500}
            height={500}
            src={bgImage} alt="cardImage" /> 
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative rounded-2xl bg-[#28b485] text-black p-10 md:p-12 min-h-72 shadow-2xl">
          <h3 className="text-[21px] font-semibold mb-20 leading-snug">
            We’re a registered UK pharmacy so<br />
            your information is secure with us.
          </h3>

          <Link href="/how-it-works" className="underline text-[16px]">
            See how it works
          </Link>

          <div className="absolute bottom-0 right-4 h-48 w-48 opacity-50">
            {/* image  */}
            <Image width={500} height={500} src={bgImage2} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Card;
