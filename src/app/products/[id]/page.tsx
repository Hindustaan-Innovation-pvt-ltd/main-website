import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data.json";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { buildPageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return data.solutions.items.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const solution = data.solutions.items.find((item) => item.id === id);

  if (!solution) return {};

  return buildPageMetadata({
    title: solution.title,
    description: solution.shortDescription || solution.description,
    canonical: `/products/${id}`,
  });
}

export default async function SolutionDetailPage({ params }: Props) {
  const { id } = await params;
  const solution = data.solutions.items.find((item) => item.id === id);

  if (!solution) {
    notFound();
  }

  return <ProductDetailClient id={id} />;
}
