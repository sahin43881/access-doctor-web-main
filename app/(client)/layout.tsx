import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: {
    default: "Access Doctor - Online Doctor and Pharmacy UK | Free Delivery",
    template: "%s | Access Doctor",
  },
  description:
    "Access Doctor is a UK-based online doctor and pharmacy service that offers free delivery. We provide a wide range of services, including online doctor consultations, prescription delivery, and pharmacy services.",
};

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}

