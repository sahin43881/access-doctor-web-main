import DeliveryCard from "@/components/layout/DeliveryCard";
import Banner from "@/public/who-we-are/Banner1.webp";
import img1 from "@/public/who-we-are/Banner1.svg";
import img2 from "@/public/who-we-are/Banner1 (1).svg";
import img3 from "@/public/who-we-are/Banner1 (2).svg";
import img4 from "@/public/who-we-are/Banner101.svg"
import Image from "next/image";
import Link from "next/link";

const Page = () => {
  return (
    <section className="w-full">
      {/* (SM) */}
      <div className="block md:hidden">
        {/* Image */}
        <div
          className="h-65 w-full"
          style={{
            backgroundImage: `url(${Banner.src})`,
            backgroundSize: "cover",
            backgroundPosition: "right top",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Content  */}
        <div className="bg-[#031C3A] px-6 py-10 text-left">
          <h1 className="text-3xl font-bold text-white leading-snug">
            A pharmacy service built for{" "}
            <span className="text-[#2AB3C8]">everyone.</span>
          </h1>

          <p className="mt-5 text-white/80 text-base">
            At Access Doctor, we understand that most people will take
            medication, either for a short or long term treatment at some point
            in their lives. Our mission is to make the access to medication as
            safe and simple as possible.
          </p>

          <button className="mt-7 rounded-full bg-[#2AB3C8] px-7 py-3 text-[#031C3A] font-medium">
            Sign up for free
          </button>
        </div>
      </div>

      {/*  (MD+) */}
      <div
        className="relative hidden md:flex min-h-125 items-center"
        style={{
          backgroundImage: `url(${Banner.src})`,
          backgroundSize: "cover",
          backgroundPosition: "right center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Content */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="">
            <h1 className="text-5xl font-bold text-[#031C3A] leading-tight">
              A pharmacy service <br />
              built for <span className="text-[#2AB3C8]">everyone.</span>
            </h1>

            <p className="mt-6 text-lg md:w-1/2 text-[#031C3A]/80">
              At Access Doctor, we understand that most people will take
              medication, either for a short or long term treatment at some
              point in their lives. Our mission is to make the access to
              medication as safe and simple as possible.
            </p>

            <button className="mt-8 rounded-lg bg-[#2AB3C8] px-8 py-3 text-white font-medium hover:bg-[#031C3A] duration-300 transition">
              Sign up for free
            </button>
          </div>
        </div>
      </div>
       {/* {card} */}
       <div className="max-w-6xl mx-auto px-5 pt-20">
        <div className="w-2/3 mx-auto">
           <h2 className="text-center text-2xl md:text-4xl font-bold mb-5">
              Your medication. <br /> Approved by qualified prescribers.
            </h2>
        </div>
           

            <DeliveryCard
              title="We believe everyone deserves"
              highlight="healthcare."
              description="Our wide range of products means you can easily find the right treatment for your condition."
              bgColor="bg-[#031C3A]"
              image={img1}
            />

            <DeliveryCard
              title="Helping you take control of"
              highlight="your health."
              description="Access Doctor makes it easy and affordable to manage your treatment."
              bgColor="bg-[#0F2F24]"
              image={img2}
            />

            <DeliveryCard
              title="Making your healthcare"
              highlight="easy to understand."
              description="Our jargon-free process lets you order confidently and quickly."
              bgColor="bg-[#4A0E00]"
              image={img3}
            />
          </div>
          {/* {Learn more} */}
          <div className="w-full bg-white py-20 px-4">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-6">
        
        {/* Illustration */}
        <div className="relative 
          w-28 h-28 
          md:w-44 md:h-44 
          lg:w-52 lg:h-52">
          <Image
            src={img4} 
            alt="How we work"
            fill
            className="object-contain"
          />
        </div>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Learn more about how we work.
        </h2>

        {/* Description */}
        <p className="text-black max-w-xl text-sm md:text-[16px]">
          Discover the entire process of how we work at Access Doctor.
        </p>

        {/* Link */}
        <Link
          href="/how-it-works"
          className="flex items-center gap-2 text-sky-500 font-medium hover:gap-3 transition-all"
        >
          How we work
          <span className="text-lg">›</span>
        </Link>
      </div>
    </div>
    </section>
  );
};

export default Page;
