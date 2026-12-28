"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { differentiatorsContent } from "@/data/homepage";
import { easeOut, viewOnce } from "@/components/home/motion-effects";

export function WhyChooseUs() {
  const cards = differentiatorsContent.items;

  return (
    <section id="why-us" className="section-pad relative z-0">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">{differentiatorsContent.label}</p>
        <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-heading sm:text-4xl">
          {differentiatorsContent.title}
        </h2>
        <p className="mt-3 max-w-xl text-muted">{differentiatorsContent.subtitle}</p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {cards.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewOnce}
              transition={{ delay: index * 0.08, duration: 0.5, ease: easeOut }}
              className="surface-card grid h-full gap-5 rounded-2xl border p-6 shadow-lg sm:grid-cols-[1fr_9rem] sm:items-center sm:p-8"
            >
              <div>
                <div className="h-1.5 w-12 rounded-full bg-[#5CCFB6]" />
                <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-muted">
                  {String(index + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-heading sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-square">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(min-width: 640px) 9rem, 100vw"
                  className="object-cover"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
