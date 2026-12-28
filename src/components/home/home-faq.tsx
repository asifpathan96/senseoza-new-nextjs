import { ChevronDown } from "lucide-react";
import { homeFaqContent } from "@/data/homepage";

/**
 * Visible FAQ for the homepage. Uses native <details> so every answer is in the
 * server-rendered HTML (required for the FAQPage schema to match visible content).
 */
export function HomeFaq() {
  return (
    // A <div> wrapper keeps the light/dark band order of the homepage sections unchanged.
    <div id="faq" className="section-pad relative">
      <section className="mx-auto max-w-3xl" aria-labelledby="home-faq-title">
        <p className="section-kicker">{homeFaqContent.label}</p>
        <h2 id="home-faq-title" className="mt-3 font-heading text-3xl font-semibold tracking-tight text-heading sm:text-4xl">
          {homeFaqContent.title}
        </h2>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {homeFaqContent.items.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-heading sm:text-lg [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
