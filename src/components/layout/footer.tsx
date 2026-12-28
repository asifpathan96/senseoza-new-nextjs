import Link from "next/link";
import { siteConfig } from "@/lib/seo";
import { BrandLogo } from "@/components/layout/brand-logo";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/services/ai-marketing", label: "AI Marketing" },
  { href: "/services/seo", label: "SEO Services" },
  { href: "/services/social-media", label: "Social Media" },
  { href: "/services/content-marketing", label: "Content Marketing" },
  { href: "/services/ppc-ads", label: "PPC & Paid Ads" },
  { href: "/services/web-design", label: "Web Design" },
  { href: "/services/ai-agents-automation", label: "AI Agents & Automation" },
  { href: "/real-estate-marketing-pune", label: "Real Estate Marketing" },
];

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const socialLinks = [
  {
    href: siteConfig.social.linkedin,
    label: "Senseoza on LinkedIn",
    icon: (
      <svg {...iconProps}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    href: siteConfig.social.instagram,
    label: "Senseoza on Instagram",
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    href: siteConfig.social.facebook,
    label: "Senseoza on Facebook",
    icon: (
      <svg {...iconProps}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="site-footer relative z-10 w-full">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <BrandLogo />
            <p className="mt-3 text-sm leading-relaxed text-muted">
              We are an AI-powered digital marketing agency helping businesses
              grow through innovative strategies, data-driven insights, and
              creative excellence.
            </p>
            <ul className="mt-5 flex items-center gap-3" aria-label="Senseoza on social media">
              {socialLinks.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(13,13,26,0.15)] text-muted transition-colors hover:border-heading hover:text-heading"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-heading">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-heading">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-heading">
              Services
            </h4>
            <ul className="mt-4 space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-heading">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-heading">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>
                <span className="block text-xs font-semibold uppercase text-muted">
                  Email Us
                </span>
                <a href={`mailto:${siteConfig.email}`} className="text-foreground hover:text-heading">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span className="block text-xs font-semibold uppercase text-muted">
                  Call Us
                </span>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="text-foreground hover:text-heading"
                >
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200">
        <p className="mx-auto max-w-7xl px-6 py-5 text-center text-xs text-muted sm:px-10">
          © {new Date().getFullYear()} Senseoza. All rights reserved. Turning
          Presence into Power.
        </p>
      </div>
    </footer>
  );
}
