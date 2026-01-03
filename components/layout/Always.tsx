import Image from "next/image";
import Link from "next/link";

const productCards = [
  {
    id: 1,
    title: "Contraceptives",
    price: "From £11.99",
    image: "/contraceptive-pills.jpg",
  },
  {
    id: 2,
    title: "Dandruff",
    price: "From £13.99",
    image: "/man-with-dandruff-treatment.jpg",
  },
  {
    id: 3,
    title: "Pain Relief",
    price: "From £10.99",
    image: "/pain-relief-medication-bottles.jpg",
  },
  {
    id: 4,
    title: "Weight Loss",
    price: "From £13.99",
    isSale: true,
    image: "/weight-loss-treatment.jpg",
  },
  {
    id: 5,
    title: "Acne",
    price: "From £19.99",
    image: "/acne-skincare-treatment.jpg",
  },
  {
    id: 6,
    title: "All Treatments",
    price: "Shop Now",
    image: "/assorted-health-products.jpg",
  },
];

const Always = ({ title, para }: { title: string; para: string }) => {
  return (
    <section className="max-w-6xl mx-auto">
      <div className="text-center py-10">
        {/* Heading */}
        <h2 className="text-[32px] md:text-[40px] font-bold mb-3">{title}</h2>
        <p className="text-gray-600 mb-10 px-4">{para}</p>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 px-5 mb-10">
          {productCards.map((card) => (
            <div key={card.id} className="flex flex-col items-center">
              <div className="relative w-full aspect-square mb-3 rounded-lg overflow-hidden bg-gray-100">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
                {card.isSale && (
                  <span className="absolute top-2 right-2 bg-pink-500 text-white px-2 py-1 text-xs font-bold rounded">
                    SALE
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-sm text-gray-900 mb-1">
                {card.title}
              </h3>
              <p className="text-xs text-gray-500">{card.price}</p>
            </div>
          ))}
        </div>

        {/* Banner */}
        <div
          className="
            bg-white md:bg-gray-50
            border border-gray-200
            rounded-xl
            px-4 py-4 md:px-6 md:py-4
            shadow-md md:shadow-none
            mx-4 sm:mx-0
          "
        >
          {/*  MD */}
          <div className="hidden md:flex items-center justify-center gap-3 text-center">
            {/* Icon */}
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>

            {/* Text */}
            <span className="text-gray-700 font-semibold text-[18px]">
              Order Monday to Friday before 3:00pm for same day postage.{" "}
              <Link
                href="/treatments"
                className="text-cyan-500 font-medium hover:underline"
              >
                Browse treatments →
              </Link>
            </span>
          </div>

          {/* SM  */}
          <div className="flex md:hidden items-center justify-between gap-2">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            {/* Text */}
            <span className="text-gray-700 font-semibold text-[15px] leading-snug text-left flex-1">
              Order Monday to Friday before 3:00pm for same day postage.
            </span>

            {/* Right */}
            <span className="text-cyan-500 font-semibold text-lg mt-1">→</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Always;
