import { PageHero } from "@/components/pages/page-hero";
import { ServicesCatalog } from "@/components/pages/services-catalog";
import { ContactCTA } from "@/components/home/contact-cta";
import { serviceOverview } from "@/data/service-pages";
import { generateSEO } from "@/lib/seo";
import { PageSchema } from "@/components/shared/page-schema";

export const metadata = generateSEO({
  title: "Digital Marketing Services in Pune",
  description:
    "Digital marketing services in Pune: SEO and AEO, Google and Meta Ads, social media, content, websites and AI automation, run by one accountable team.",
  path: "/services",
  keywords: ["digital marketing services", "SEO", "PPC", "AI marketing"],
});

export default function ServicesPage() {
  return (
    <div className="page-ambient">
      <PageSchema
        type="CollectionPage"
        name="Digital Marketing Services in Pune"
        description={serviceOverview.description}
        path="/services"
        breadcrumb="Services"
      />
      <PageHero
        label={serviceOverview.label}
        title={serviceOverview.title}
        highlight={serviceOverview.highlight}
        description={serviceOverview.description}
        primaryCta="Get Started Today"
        secondaryCta="View Case Studies"
        secondaryHref="/case-studies"
      />

      <ServicesCatalog items={serviceOverview.items} />

      <ContactCTA />
    </div>
  );
}
