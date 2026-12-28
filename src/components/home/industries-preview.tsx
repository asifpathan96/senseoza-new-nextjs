"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Hotel,
  Laptop,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { industriesContent } from "@/data/homepage";
import { easeOut, viewOnce } from "@/components/home/motion-effects";

const icons: Record<(typeof industriesContent.items)[number]["icon"], LucideIcon> = {
  building: Building2,
  health: HeartPulse,
  education: GraduationCap,
  retail: ShoppingBag,
  tech: Laptop,
  services: Briefcase,
  factory: Factory,
  hospitality: Hotel,
};

export function IndustriesPreview() {
  return (
    <section id="industries" className="section-pad relative">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewOnce}
          className="section-kicker"
        >
          {industriesContent.label}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewOnce}
          transition={{ duration: 0.7, ease: easeOut }}
          className="mt-3 max-w-lg font-heading text-3xl font-semibold tracking-tight text-heading sm:text-4xl"
        >
          {industriesContent.title}
        </motion.h2>
        <p className="mt-3 max-w-xl text-muted">{industriesContent.subtitle}</p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industriesContent.items.map((item, index) => {
            const Icon = icons[item.icon];
            const href = "href" in item ? item.href : undefined;
            const body = (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight text-heading">
                  {item.title}
                </h3>
                {href && (
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    See our real estate work
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                )}
              </>
            );
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewOnce}
                transition={{ delay: index * 0.04, duration: 0.45, ease: easeOut }}
              >
                {href ? (
                  <Link
                    href={href}
                    className="surface-card block h-full rounded-2xl border border-primary/40 p-6 transition hover:-translate-y-1 hover:border-primary"
                  >
                    {body}
                  </Link>
                ) : (
                  <div className="surface-card h-full rounded-2xl border p-6">{body}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
