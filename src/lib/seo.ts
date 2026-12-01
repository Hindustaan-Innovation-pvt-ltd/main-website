import type { Metadata } from "next";

export const SITE_URL = "https://hindustaan.in";
export const SITE_NAME = "Hindustaan Innovations Private Limited";
export const DEFAULT_OG_IMAGE = "/og-image.png";

interface PageSeoOptions {
  title?: string;
  description: string;
  canonical: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  robots?: Metadata["robots"];
}

/**
 * Builds consistent Next.js Metadata (canonical, OpenGraph, Twitter, robots)
 * without altering page rendering or visual components.
 */
export function buildPageMetadata({
  title,
  description,
  canonical,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  publishedTime,
  robots,
}: PageSeoOptions): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const canonicalUrl = canonical === "/" ? SITE_URL : `${SITE_URL}${canonical}`;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical,
    },
    ...(robots ? { robots } : {}),
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
