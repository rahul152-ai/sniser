"use client";

import { motion } from "framer-motion";
import {
  Send,
  FileText,
  PenLine,
  AudioLines,
  TrendingUp,
} from "lucide-react";

const STEPS = [
  { icon: Send, num: "STEP 1", label: "Contact Sniser" },
  { icon: FileText, num: "STEP 2", label: "Exclusive Content Agreement" },
  { icon: PenLine, num: "STEP 3", label: "Studio Production & Mixing" },
  { icon: AudioLines, num: "STEP 4", label: "Exclusive Platform Release" },
  { icon: TrendingUp, num: "STEP 5", label: "Revenue Generation & Profit Share" },
];

export default function StepsBar() {
  return (
    <section className="px-5 pb-16 md:pb-20">
      <div className="mx-auto max-w-page rounded-card bg-panel px-6 py-9">
        <div className="grid grid-cols-2 gap-y-7 text-center sm:grid-cols-3 md:grid-cols-5 md:gap-3">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="px-2"
              >
                <div className="mx-auto mb-3 grid h-11 w-11 place-items-center text-brand">
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <div className="font-display text-[11px] font-bold tracking-[0.18em] text-brand">
                  {s.num}
                </div>
                <div className="mt-1 text-[13px] font-medium leading-snug text-white">
                  {s.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
