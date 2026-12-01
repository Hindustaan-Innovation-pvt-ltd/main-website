import type { Metadata } from "next";
import { AboutUs } from "@/components/about/aboutus";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Hindustaan Innovations Private Limited — our story, mission, vision, values, team, and how we help Indian businesses automate smarter with AI.",
  canonical: "/about",
});

export default function AboutPage() {
  return <AboutUs />;
}
