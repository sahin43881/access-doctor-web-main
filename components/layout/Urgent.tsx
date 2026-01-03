import Image from "next/image";
import PharmacistImg from "@/public/footer/Banner1.png";
import bgShape1 from "@/public/footer/BgBaner.png";
import Link from "next/link";

const Urgent = () => {
  return (
    <section
      className="
        relative  
        bg-slate-50 py-16 px-6 md:px-12 lg:px-24 overflow-hidden
        bg-no-repeat bg-center bg- md:bg-cover
      "
      style={{
        backgroundImage: `url(${bgShape1.src})`,
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center md:gap-20 gap-10 md:pl-20">

        {/* Image  */}
        <div className="w-full md:w-1/3 flex justify-center">
          <Image
            src={PharmacistImg}
            alt="Pharmacist"
            className="
              object-contain
              w-52 sm:w-64
              md:w-full md:object-cover
              max-w-sm
            "
          />
        </div>

        {/* Content */}
        <div className="w-full  mb-10 space-y-3">
          <h2 className="text-[33px] font-bold text-slate-900">
            We're here to help.
          </h2>

          <p className="text-[16px] text-black">
            Our friendly team is available to help Monday to Friday 9:00am – 5:00pm.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/help-centre"
              className="bg-[#2EB4C9] hover:bg-[#269fb3] text-black font-medium py-3 px-6 rounded-lg flex items-center gap-2 transition-colors"
            >
              <span className="border-2 border-black pt-1 rounded-full p-0.5 text-[10px] w-5 h-5 flex items-center justify-center font-bold">
                i
              </span>
              Visit help centre
            </Link>

            <Link
              href="/"
              className="bg-[#3BB78F] hover:bg-[#329b7a] text-black font-medium py-3 px-6 rounded-lg flex items-center gap-2 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                />
              </svg>
              Get in touch
            </Link>
          </div>

          <p className="text-sm  text-slate-500 pt-4">
            If you need urgent assistance, do not use this service. Call 111, or
            in an emergency call 999.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Urgent;
