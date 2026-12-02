import type { Metadata } from "next";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

const DEFAULT_SITE_NAME = "Mahjong Success";
const DEFAULT_DESCRIPTION = "Learn Mahjong in Dubai with Mahjong Success — structured lessons, guided play sessions, and a vibrant community.";
const DEFAULT_URL = "https://mahjongsuccess.com";

/**
 * Fetch a CMS page's SEO data by slug and return a Next.js Metadata object.
 * Falls back to default values when CMS returns no data.
 */
export async function generatePageMetadata(
  slug: string,
  defaultTitle?: string
): Promise<Metadata> {
  try {
    const res = await fetch(`${API_URL}/cms/pages/${slug}`, {
      cache: "no-store", // Always fresh — Next.js will SSR this per-request
    });

    if (!res.ok) throw new Error("CMS fetch failed");

    const page = await res.json();

    const title = page.metaTitle || (defaultTitle ? `${defaultTitle} | ${DEFAULT_SITE_NAME}` : DEFAULT_SITE_NAME);
    const description = page.metaDescription || DEFAULT_DESCRIPTION;
    const url = page.metaUrl || `${DEFAULT_URL}/${slug === "home" ? "" : slug}`;
    const keywords = page.metaKeyword || undefined;

    const ogTitle = page.ogMetaTitle || title;
    const ogDescription = page.ogMetaDescription || description;
    const twitterTitle = page.twitterMetaTitle || title;
    const twitterDescription = page.twitterMetaDescription || description;

    return {
      title,
      description,
      keywords,
      openGraph: {
        title: ogTitle,
        description: ogDescription,
        url,
        siteName: DEFAULT_SITE_NAME,
        type: "website",
        images: [
          {
            url: `${DEFAULT_URL}/mahjong-success-logo.png`,
            width: 1200,
            height: 630,
            alt: ogTitle,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: twitterTitle,
        description: twitterDescription,
        images: [`${DEFAULT_URL}/mahjong-success-logo.png`],
      },
      alternates: {
        canonical: url,
      },
    };
  } catch {
    return {
      title: defaultTitle ? `${defaultTitle} | ${DEFAULT_SITE_NAME}` : DEFAULT_SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      openGraph: {
        title: defaultTitle ? `${defaultTitle} | ${DEFAULT_SITE_NAME}` : DEFAULT_SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        siteName: DEFAULT_SITE_NAME,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: defaultTitle ? `${defaultTitle} | ${DEFAULT_SITE_NAME}` : DEFAULT_SITE_NAME,
        description: DEFAULT_DESCRIPTION,
      },
    };
  }
}
