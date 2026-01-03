import type { Metadata } from "next";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: decodeURIComponent(slug),
    description: `Product details for ${decodeURIComponent(slug)}`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  return (
    <div className="container px-4 py-12">
      <h1 className="mb-6 text-4xl font-bold">{decodeURIComponent(slug)}</h1>
      <div className="prose max-w-3xl">
        <p className="text-lg text-muted-foreground">
          Product detail page for {decodeURIComponent(slug)}. Content to be added.
        </p>
      </div>
    </div>
  );
}

