import type { Metadata } from "next";

type Props = {
  params: Promise<{
    category: string;
    treatment: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, treatment } = await params;
  return {
    title: `${treatment} - ${category}`,
    description: `Learn about ${treatment} treatment in ${category} category`,
  };
}

export default async function TreatmentPage({ params }: Props) {
  const { category, treatment } = await params;

  return (
    <div className="container px-4 py-12">
      <h1 className="mb-6 text-4xl font-bold">
        {decodeURIComponent(treatment)} - {decodeURIComponent(category)}
      </h1>
      <div className="prose max-w-3xl">
        <p className="text-lg text-muted-foreground">
          Treatment detail page for {decodeURIComponent(treatment)} in{" "}
          {decodeURIComponent(category)} category. Content to be added.
        </p>
      </div>
    </div>
  );
}

