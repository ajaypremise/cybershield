import type { Metadata } from "next";

export function publicMetadata(title: string, description: string, path: string): Metadata {
  const branding = `${title} | CyberShield`;
  const image = "/cybershield-logo.png";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: branding, description, url: path, siteName: "CyberShield Australia",
      locale: "en_AU", type: "website",
      images: [{ url: image, alt: "CyberShield" }],
    },
    twitter: { card: "summary", title: branding, description, images: [image] },
  };
}
