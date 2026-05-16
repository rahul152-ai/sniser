"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Star, Settings } from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "NO UPFRONT COSTS",
    body: "We invest in you. We cover the financial cost so you don't have to stress about the budget.",
    highlight: false,
  },
  {
    icon: Star,
    title: "EXCLUSIVE OPPORTUNITIES",
    body: "Connecting your sound to the world. We provide a platform built specifically to elevate your career.",
    highlight: true,
  },
  {
    icon: Settings,
    title: "FULL-SERVICE SUPPORT",
    body: "From studio to release, we are with you at every stage of the creation and release process.",
    highlight: false,
  },
];

export default function Features() {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-page px-5">
        <p className="text-center text-[11px] font-bold tracking-[0.25em] text-brand">
          ONLY WITH SNISER
        </p>
        <h2 className="mt-2 text-center font-display text-3xl font-extrabold sm:text-4xl md:text-[38px]">
          Create. Record. Release. <span className="text-brand">Earn</span>
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className={`rounded-card border p-6 transition-colors ${
                  f.highlight
                    ? "border-brand bg-brand text-bg"
                    : "border-line bg-panel hover:border-brand"
                }`}
              >
                <div
                  className={`mb-4 grid h-11 w-11 place-items-center rounded-lg ${
                    f.highlight ? "bg-bg text-brand" : "bg-panel-2 text-brand"
                  }`}
                >
                  <Icon size={20} />
                </div>
                <h3 className="mb-2.5 font-display text-sm font-bold tracking-[0.12em]">
                  {f.title}
                </h3>
                <p
                  className={`text-[13.5px] leading-relaxed ${
                    f.highlight ? "text-bg/80" : "text-muted"
                  }`}
                >
                  {f.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
