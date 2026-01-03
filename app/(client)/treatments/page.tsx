import Image from "next/image";
import Banner from "@/public/treatments/az.png";
import FilterCard from "@/components/layout/FilterCard";
import Always from "@/components/layout/Always";

const page = () => {
  return (
    <section >
      <div className="relative w-full min-h-[300px] md:min-h-[380px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <Image
            src={Banner}
            alt="A-Z of Treatments"
            fill
            priority
            className="object-cover object-right"
          />
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl text-white">
            <h2 className="text-3xl sm:text-4xl md:text-[40px] font-bold mb-4">
              A-Z of Treatments
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed line-clamp-2">
              Our online doctors can treat almost everything your regular GP
              can. Even if the condition or symptom that you’re looking for
              isn’t listed, we might still .
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mb-5 mx-auto flex items-center justify-center">
        {/* Filter Card */}
        <FilterCard />
      </div>
      {/* {Always} */}
      <div className="mb-10">
        <Always
        title="Browse by category"
        para="Discover categories which are the most popular with our patients."
      />
      </div>
      
    </section>
  );
};

export default page;
