import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://jpservice.in";
const title = "Washing Machine Service Center Gummidipoondi | Doorstep Repair Thiruvallur";
const description =
  "Same-day doorstep washing machine repair in Gummidipoondi, Periyapalayam, Uthukottai, Thiruvallur and Redhills. LG, Samsung, IFB, Whirlpool, Bosch and Haier service.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e40af",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Washing machine service center Gummidipoondi",
    "Washing machine repair Gummidipoondi",
    "Washing machine service Periyapalayam",
    "Washing machine repair Periyapalayam",
    "Washing machine service Uthukottai",
    "Washing machine repair Uthukottai",
    "Washing machine service Thiruvallur",
    "Washing machine repair Thiruvallur",
    "Washing machine service Redhills",
    "Washing machine repair Redhills",
    "Doorstep washing machine service Thiruvallur",
    "LG washing machine service Thiruvallur",
    "Samsung washing machine service Redhills",
    "IFB washing machine repair Gummidipoondi",
    "Whirlpool washing machine service Gummidipoondi",
    "Bosch washing machine service Thiruvallur",
    "Haier washing machine service Redhills",
  ],
  applicationName: "JP Service",
  authors: [{ name: "JP Service" }],
  creator: "JP Service",
  publisher: "JP Service",
  category: "Home appliance repair service",
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/assets/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/assets/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: "/",
    locale: "en_IN",
    siteName: "JP Service",
    title: "JP Service | Reliable Appliance Repair in Thiruvallur",
    description:
      "Trusted doorstep washing machine repair and appliance service in Gummidipoondi, Periyapalayam, Uthukottai, Thiruvallur and Redhills.",
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "JP Service appliance repair in Thiruvallur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JP Service | Reliable Appliance Repair in Thiruvallur",
    description:
      "Same-day doorstep washing machine repair and appliance service across Gummidipoondi, Periyapalayam, Uthukottai, Thiruvallur and Redhills.",
    images: ["/assets/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": `${siteUrl}/#person`,
      "@type": "Person",
      name: "JP Service",
      alternateName: "JP Service Center",
      jobTitle: "Appliance Repair Specialist",
      description:
        "Owner-led doorstep washing machine and appliance repair service provider serving Thiruvallur district and nearby areas.",
      url: `${siteUrl}/`,
      knowsAbout: [
        "Washing machine repair",
        "Washing machine service",
        "Front load washing machine repair",
        "Top load washing machine repair",
        "Semi automatic washing machine repair",
        "Doorstep appliance repair",
      ],
    },
    {
      "@id": `${siteUrl}/#primaryimage`,
      "@type": "ImageObject",
      url: `${siteUrl}/assets/og-image.png`,
      width: 1200,
      height: 630,
    },
    {
      "@id": `${siteUrl}/#organization`,
      "@type": ["Organization", "LocalBusiness"],
      name: "JP Service",
      alternateName: ["JP Service Center", "JP Appliance Repair"],
      url: `${siteUrl}/`,
      description,
      legalName: "JP Service",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/assets/logo.png`,
        width: 512,
        height: 512,
      },
      image: {
        "@id": `${siteUrl}/#primaryimage`,
      },
      telephone: "+91 95852 89293",
      email: "service@jpservice.in",
      priceRange: "Affordable",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Janapachathiam Kotroad, Periyapalayam Road",
        addressLocality: "Thiruvallur District",
        addressRegion: "Tamil Nadu",
        postalCode: "601102",
        addressCountry: "IN",
      },
      areaServed: ["Gummidipoondi", "Periyapalayam", "Uthukottai", "Thiruvallur", "Redhills"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "20:00",
        },
      ],
      serviceType: [
        "Washing machine service center",
        "Doorstep washing machine repair",
        "Front load washing machine repair",
        "Top load washing machine repair",
        "Semi automatic washing machine repair",
        "Washing machine installation service",
        "Washing machine maintenance service",
        "Washing machine spare parts replacement",
      ],
      brand: ["LG", "Samsung", "IFB", "Whirlpool", "Bosch", "Haier"],
      founder: {
        "@id": `${siteUrl}/#person`,
      },
      mainEntityOfPage: {
        "@id": `${siteUrl}/#webpage`,
      },
    },
    {
      "@id": `${siteUrl}/#website`,
      "@type": "WebSite",
      name: "JP Service",
      url: `${siteUrl}/`,
      description:
        "Doorstep washing machine repair and appliance service in Gummidipoondi, Periyapalayam, Uthukottai, Thiruvallur and Redhills.",
      inLanguage: "en-IN",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@id": `${siteUrl}/#webpage`,
      "@type": "WebPage",
      url: `${siteUrl}/`,
      name: title,
      description,
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      about: {
        "@id": `${siteUrl}/#organization`,
      },
      breadcrumb: {
        "@id": `${siteUrl}/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${siteUrl}/#primaryimage`,
      },
      inLanguage: "en-IN",
      datePublished: "2024-01-01",
      dateModified: "2026-07-25",
    },
    {
      "@id": `${siteUrl}/#breadcrumb`,
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteUrl}/`,
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-background text-on-surface font-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}