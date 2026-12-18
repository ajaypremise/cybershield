import type { Metadata, Viewport } from "next";
import "./globals.css";

const origin = "https://www.cybershieldau.com.au";
const name = "CyberShield";
const description = "Practical IT, network, device, identity and privacy cybersecurity support for Australian homes and businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "IT & Cybersecurity Support Australia | CyberShield", template: "%s | CyberShield" },
  description,
  robots: { index: true, follow: true },
  icons: { icon: "/cybershield-icon.png", apple: "/cybershield-icon.png" },
};
export const viewport: Viewport = { themeColor: "#071326", colorScheme: "dark", width: "device-width", initialScale: 1 };

const structured = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": origin + "/#organization",
      name,
      alternateName: "CyberShield Australia",
      legalName: "CYBERSHIELD PTY LIMITED",
      url: origin,
      description,
      logo: origin + "/cybershield-icon.png",
      email: "info@cybershieldau.com.au",
      telephone: "+61480811159",
      identifier: [
        { "@type": "PropertyValue", propertyID: "ABN", value: "67672789409" },
        { "@type": "PropertyValue", propertyID: "ACN", value: "672789409" }
      ],
      sameAs: ["https://maps.app.goo.gl/vtdTqXHNJb9hAexX8?g_st=ic"],
      address: { "@type": "PostalAddress", streetAddress: "121 Collins St", addressLocality: "Melbourne", addressRegion: "VIC", postalCode: "3000", addressCountry: "AU" },
    },
    {
      "@type": "WebSite",
      "@id": origin + "/#website",
      url: origin,
      name,
      alternateName: "CyberShield Australia",
      inLanguage: "en-AU",
      publisher: { "@id": origin + "/#organization" }
    }
  ]
};
export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en-AU"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,"\\u003c")}}/></body></html>;
}
