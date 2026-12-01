import type { Metadata } from "next";
import Footer2 from "@/components/landing/footer2";
import { ContactSection } from "@/components/contact/ContactSection";
import ContactFaqSection from "@/components/contact/ContactFAQ";
import { buildPageMetadata } from "@/lib/seo";

interface ContactPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  searchParams,
}: ContactPageProps): Promise<Metadata> {
  const params = await searchParams;
  const hasQueryParams = Object.keys(params).length > 0;

  return buildPageMetadata({
    title: "Contact Us",
    description:
      "Get in touch with Hindustaan Innovations Private Limited to discuss your AI automation, software engineering, and technology needs.",
    canonical: "/contact",
    robots: hasQueryParams
      ? { index: false, follow: true }
      : { index: true, follow: true },
  });
}

export default function ContactPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f5f5] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 overflow-hidden transition-colors duration-200">
      <ContactSection />
      <ContactFaqSection />
      <Footer2 />
    </div>
  );
}
