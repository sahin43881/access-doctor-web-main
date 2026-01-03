"use client";

const data = [
  {
    letter: "A",
    items: [
      "Acid Reflux Treatments",
      "Acne Treatments",
      "Allergies and Hay Fever Medication",
      "Alternatives to the Pill",
      "Asthma Inhalers",
      "Athlete's Foot",
    ],
  },
  {
    letter: "B",
    items: ["Bacterial Vaginosis Treatment", "Bruising Treatments"],
  },
  {
    letter: "C",
    items: [
      "Chesty Cough Treatments",
      "Chlamydia Treatments",
      "Cold & Flu Treatments",
      "Combined Pill",
      "COVID-19 Test Kits",
    ],
  },
  {
    letter: "D",
    items: [
      "Dandruff Treatments",
      "Dental Care Treatments",
      "Diarrhoea",
      "Dry Cough Treatments",
      "Dry Eye",
    ],
  },
  {
    letter: "E",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "F",
    items: ["Fungal Nail Infections", "Flu Treatments"],
  },
  {
    letter: "G",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "H",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "I",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "J",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "M",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "N",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "O",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "P",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "R",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "S",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "T",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
  {
    letter: "W",
    items: [
      "Eczema Treatments",
      "Emergency Contraception",
      "Erectile Dysfunction",
    ],
  },
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const FilterCard = () => {
  return (
    <section className="w-full py-16">
     {/* Alphabet Filter */}
<div className="w-full flex justify-center mb-16">
  <div className="grid grid-cols-7 sm:grid-cols-7 md:grid-cols-13 gap-2 text-[22px] font-bold">
    {alphabet.map((char) => {
      const exists = data.some((d) => d.letter === char);
      return (
        <a
          key={char}
          href={exists ? `#section-${char}` : undefined}
          className={`text-center transition ${
            exists
              ? "text-[#031C3A] hover:bg-[#2AB3C8] px-3 rounded-sm cursor-pointer"
              : "text-gray-300 cursor-not-allowed"
          }`}
        >
          {char}
        </a>
      );
    })}
  </div>
</div>




     {/* Cards */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto px-4">
  {data.map((group) => (
    <div
      key={group.letter}
      id={`section-${group.letter}`}
      className="border rounded-md overflow-hidden scroll-mt-28 transition-shadow duration-300 hover:shadow-lg focus-within:shadow-lg group"
      tabIndex={0} // keyboard focus support
      onMouseDown={(e) => e.preventDefault()} // prevent click focus
    >
      {/* Letter Header */}
      <div className="flex items-center gap-4 px-4 py-3 bg-gray-50">
        {/* Letter Circle */}
        <span
          className="bg-[#2AB3C8] text-white font-bold w-10 h-10 text-lg flex items-center justify-center rounded-md
          transition-colors duration-300 hover:bg-[#031C3A] group-hover:bg-[#031C3A] group-focus:bg-[#031C3A]"
        >
          {group.letter}
        </span>
        {/* Line */}
        <div
          className="flex-1 h-[2px] bg-[#2AB3C8] rounded-full transition-colors duration-300 group-focus:bg-[#031C3A]"
        />
      </div>

      {/* Items */}
      <ul>
        {group.items.map((item, i) => (
          <li
            key={i}
            className="flex items-center justify-between px-5 py-3 border-t text-sm cursor-pointer"
          >
            <span>{item}</span>
            <span className="text-gray-400">→</span>
          </li>
        ))}
      </ul>
    </div>
  ))}
</div>

    </section>
  );
};

export default FilterCard;
