import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help Centre",
  description: "Get help and support from Access Doctor",
};

export default function HelpCentrePage() {
  return (
    <div className="container px-4 py-12">
      <h1 className="mb-6 text-4xl font-bold">Help Centre</h1>
      <div className="prose max-w-3xl">
        <p className="text-lg text-muted-foreground">
          This page will contain help and support information. Content to be added.
        </p>
      </div>
    </div>
  );
}

