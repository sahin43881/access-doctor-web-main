import React from "react";
import { Facebook, Instagram, Send } from "lucide-react";
import Urgent from "./Urgent";
import FooterImg from "@/public/footer/Screenshot From 2025-12-30 10-38-09.png";
import FooterImg2 from "@/public/footer/Banner1 (1).svg";
import FooterImg3 from "@/public/footer/Banner1 (2).svg";
import FooterImg4 from "@/public/footer/Banner1 (3).svg";
import FooterImg5 from "@/public/footer/Banner1 (4).svg";

import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <>
      {/* Urgent */}
      <div className="mb-16">
        <Urgent />
      </div>
      <footer className="max-w-6xl mx-auto px-6 font-sans text-[#002B49]">
        <hr className="border-gray-100 mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 pb-12">
          {/* Left Side */}
          <div className="space-y-12">
            {/* Certifications */}
            <div>
              <h3 className="font-bold text-[16px] mb-6">
                Certifications & verification
              </h3>
              <div className="grid grid-cols-3 gap-6 items-center max-w-sm">
                <div className="h-10 bg-gray-50 rounded flex items-center justify-center">
                  <Image
                    src={FooterImg}
                    alt="Certification Image"
                    className="object-contain h-10 w-50"
                  />
                </div>
                <div className="h-10 bg-gray-50 rounded flex items-center justify-center ">
                  <Image
                    src={FooterImg2}
                    alt="Certification Image"
                    className="object-contain h-10 w-50"
                  />
                </div>
                <div className="h-10 bg-gray-50 rounded flex items-center justify-center">
                  <Image
                    src={FooterImg3}
                    alt="Certification Image"
                    className="object-contain h-10 w-50"
                  />
                </div>
                <div className="h-10 bg-gray-50 rounded flex items-center justify-center">
                  <Image
                    src={FooterImg4}
                    alt="Certification Image"
                    className="object-contain h-10 w-50"
                  />
                </div>
                <div className="h-10 bg-gray-50 rounded flex items-center justify-center">
                  <Image
                    src={FooterImg5}
                    alt="Certification Image"
                    className="object-contain h-10 w-50"
                  />
                </div>
              </div>
            </div>

            {/* Payment  */}
            <div>
              <h3 className="font-bold text-[16px] mb-4">Payment options</h3>
              <div className="flex gap-3">
                <div className="w-12 h-8 border border-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-blue-800">
                  VISA
                </div>
                <div className="w-12 h-8 border border-gray-200 rounded flex items-center justify-center bg-gray-50">
                  <div className="flex -space-x-2">
                    <div className="w-4 h-4 rounded-full bg-red-500 opacity-80"></div>
                    <div className="w-4 h-4 rounded-full bg-orange-400 opacity-80"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Find */}
            <div className="flex items-center gap-4">
              <h3 className="font-bold text-[16px]">Find us on</h3>
              <div className="flex gap-2 text-gray-400">
                <Facebook className="w-6 h-6 border rounded-full p-1 cursor-pointer bg-white text-gray-500 hover:bg-blue-50 transition-colors" />
                <Instagram className="w-6 h-6 border rounded-full p-1 cursor-pointer bg-white text-gray-500 hover:bg-pink-50 transition-colors" />
              </div>
            </div>

            {/* Address */}
            <div className="flex gap-4 items-start pt-4">
              <div className="text-[#3BB78F] mt-1">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-heart-pulse"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </div>
              <div className="text-[14px] leading-tight text-gray-700">
                <p className="font-bold text-[#002B49] mb-1">Access Doctor</p>
                <p>Unit 1, 223 East India Dock Road</p>
                <p>London E14 0ED</p>
              </div>
            </div>

            <p className="text-[12px] text-gray-500 pt-4">
              © Access Doctor 2025. Registered in England & Wales Company No.
              11547747.
            </p>
          </div>

          {/* Right  */}
          <div className="border-l pl-5 space-y-12">
            {/* Information Links */}
            <div>
              <h3 className="font-bold text-[16px] mb-6">Information</h3>
              <div className="grid grid-cols-2 gap-y-4 text-[14px] text-gray-600">
                <Link href="#" className="hover:text-black">
                  Pharmacy Opening Times
                </Link>
                <Link href="#" className="hover:text-black">
                  My Account
                </Link>
                <Link href="#" className="hover:text-black">
                  Help Centre
                </Link>
                <Link href="#" className="hover:text-black">
                  A-Z Treatments
                </Link>
                <Link href="#" className="hover:text-black">
                  Delivery Information
                </Link>
                <Link href="#" className="hover:text-black">
                  Cookie Policy
                </Link>
                <Link href="#" className="hover:text-black">
                  Regulation
                </Link>
                <Link href="#" className="hover:text-black">
                  Terms and Conditions
                </Link>
                <Link href="#" className="hover:text-black">
                  Secure Payment
                </Link>
                <Link href="#" className="hover:text-black">
                  Privacy Policy
                </Link>
                <Link href="#" className="hover:text-black">
                  Blog
                </Link>
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-4">
              <h3 className="font-bold text-[16px]">
                Subscribe to our newsletter for the latest offers
              </h3>
              <div className="relative w-full max-w-md">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-1 focus:ring-[#002B49] placeholder:text-gray-400"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[#002B49]">
                  <Send className="w-5 h-5 rotate-45" />
                </button>
              </div>
              <p className="text-[13px] text-gray-500 italic">
                No spam ever. Just monthly updates and offers.
              </p>
            </div>

            <p className="text-[14px] text-gray-500 pt-8">
              Site by{" "}
              <a href="#" className="underline font-medium hover:text-black">
                iirth
              </a>
              .
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
