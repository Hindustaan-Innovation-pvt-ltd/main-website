import type { Metadata } from "next";
import { ProductsPageClient } from "@/components/products/ProductsPageClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Products",
  description:
    "Explore innovative digital products and tailored software solutions built by Hindustaan Innovations Private Limited — KarmaNisht, Bhukkadh, Ghumakkadh, TruckBharat, Onstay, Vidyum, and more.",
  canonical: "/products",
});

export default function SolutionsPage() {
  return <ProductsPageClient />;
}
