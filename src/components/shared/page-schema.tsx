import { SchemaScript } from "@/components/shared/schema-script";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/seo";

type PageSchemaProps = {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
  breadcrumb: string;
};

/** WebPage + BreadcrumbList JSON-LD for a top-level page. */
export function PageSchema({ type, name, description, path, breadcrumb }: PageSchemaProps) {
  return (
    <>
      <SchemaScript data={generateWebPageSchema({ type, name, description, url: path })} />
      <SchemaScript data={generateBreadcrumbSchema([{ name: breadcrumb, url: path }])} />
    </>
  );
}
