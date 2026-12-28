import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://senseoza.com";

export const siteConfig = {
  name: "Senseoza AI Digital Solutions",
  shortName: "Senseoza",
  description:
    "Senseoza is an AI-powered digital marketing agency in Pune for SEO, AEO, Google and Meta Ads, social media, content and websites. Get a free audit.",
  url: SITE_URL,
  ogImage: `${SITE_URL}/og-image.jpg`,
  email: "hello@senseoza.com",
  phone: "+91 9168411743",
  whatsapp: "919168411743",
  foundingYear: "2022",
  address: {
    street: "Pradhikaran",
    city: "Pune",
    state: "Maharashtra",
    zip: "411057",
    country: "IN",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/senseoza-ai/",
    instagram: "https://www.instagram.com/senseoza.ai/",
    facebook:
      "https://www.facebook.com/people/Senseoza-AI-Digital-Solutions/61585933996891/",
  },
};

/** Google shows roughly 60 characters of a title in results. */
const TITLE_LIMIT = 60;
const TITLE_SUFFIX = ` | ${siteConfig.shortName}`;

/**
 * Adds " | Senseoza" to a page title when it fits within the limit and the
 * title does not already name the brand. Long titles are left whole rather
 * than cut, so they never end mid-word.
 */
export function buildTitle(title?: string) {
  if (!title) return `${siteConfig.shortName} | AI Digital Marketing Agency in Pune`;
  if (title.includes(siteConfig.shortName)) return title;
  const withSuffix = `${title}${TITLE_SUFFIX}`;
  return withSuffix.length <= TITLE_LIMIT ? withSuffix : title;
}

type SEOProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
};

export function generateSEO({
  title,
  description = siteConfig.description,
  path = "",
  image = siteConfig.ogImage,
  noIndex = false,
  keywords = [],
  type = "website",
  publishedTime,
}: SEOProps = {}): Metadata {
  const fullTitle = buildTitle(title);

  // Homepage canonical ends in "/" so it matches the URL in the sitemap.
  const url = `${siteConfig.url}${path || "/"}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "digital marketing agency",
      "AI marketing",
      "web development",
      "SEO services",
      "Senseoza",
      ...keywords,
    ],
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    icons: {
      icon: [{ url: "/brand/mark.png", type: "image/png" }],
      apple: "/brand/mark.png",
    },
    alternates: { canonical: url },
    openGraph: {
      type,
      ...(publishedTime ? { publishedTime } : {}),
      locale: "en_IN",
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

const ORG_ID = `${siteConfig.url}/#organization`;
const BUSINESS_ID = `${siteConfig.url}/#localbusiness`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: siteConfig.address.street,
  addressLocality: siteConfig.address.city,
  addressRegion: siteConfig.address.state,
  postalCode: siteConfig.address.zip,
  addressCountry: siteConfig.address.country,
};

const areaServed = [
  { "@type": "City", name: "Pune" },
  { "@type": "City", name: "Pimpri-Chinchwad" },
  { "@type": "Country", name: "India" },
];

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    slogan: "Turning Presence Into Power.",
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/brand/logo.png`,
    },
    image: siteConfig.ogImage,
    description: siteConfig.description,
    foundingDate: siteConfig.foundingYear,
    foundingLocation: { "@type": "Place", name: "Pune, Maharashtra, India" },
    email: siteConfig.email,
    telephone: siteConfig.phone,
    sameAs: Object.values(siteConfig.social),
    address: postalAddress,
    areaServed,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: siteConfig.phone,
      email: siteConfig.email,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    image: siteConfig.ogImage,
    logo: `${siteConfig.url}/brand/logo.png`,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "₹₹",
    address: postalAddress,
    areaServed,
    sameAs: Object.values(siteConfig.social),
    parentOrganization: { "@id": ORG_ID },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  };
}

export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  const all = [{ name: "Home", url: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`,
    })),
  };
}

export function generateWebPageSchema(page: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  url: string;
}) {
  const url = `${siteConfig.url}${page.url}`;
  return {
    "@context": "https://schema.org",
    "@type": page.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.name,
    description: page.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  };
}

/** AboutPage that names Senseoza as its subject, with founding details. */
export function generateAboutSchema() {
  const url = `${siteConfig.url}/about`;
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${url}#aboutpage`,
    url,
    name: "About Senseoza AI Digital Solutions",
    description:
      "Senseoza AI Digital Solutions is a digital marketing agency founded in Pune in 2022.",
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@id": ORG_ID,
      "@type": "Organization",
      name: siteConfig.name,
      foundingDate: siteConfig.foundingYear,
      foundingLocation: { "@type": "Place", name: "Pune, Maharashtra, India" },
    },
  };
}

export function generateServiceSchema(service: {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.serviceType ?? service.name,
    description: service.description,
    provider: { "@id": BUSINESS_ID },
    areaServed,
    url: `${siteConfig.url}${service.url}`,
  };
}

export function generateBlogPostingSchema(post: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  section?: string;
}) {
  const url = `${siteConfig.url}${post.url}`;
  const image = post.image.startsWith("http")
    ? post.image
    : `${siteConfig.url}${post.image}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.description,
    image: [image],
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    articleSection: post.section,
    inLanguage: "en-IN",
    author: { "@type": "Organization", name: post.author, url: siteConfig.url },
    publisher: { "@id": ORG_ID },
  };
}

export function generateFAQSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
