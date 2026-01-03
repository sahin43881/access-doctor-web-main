import Link from "next/link"
import { GiSelfLove } from "react-icons/gi"
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your Access Doctor account",
};

export default function AccountLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex justify-center bg-muted">
      <div className="mx-auto max-w-4xl mt-10">

        {/* 🔹 Logo + Home Link */}
        <Link href="/" className="mb-10 flex items-center justify-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <GiSelfLove className="text-[#16C4AA] text-lg" />
          </div>
          <span className="text-xl font-bold">Access</span>
          <span className="text-xl">Doctor</span>
        </Link>

        {children}
      </div>
    </div>
  );
}
