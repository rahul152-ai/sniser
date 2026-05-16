"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Phone, Smartphone } from "lucide-react";

export default function TapIntoNetwork() {
  return (
    <section className="px-5 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto grid max-w-page items-center gap-8 rounded-2xl bg-panel p-8 md:grid-cols-[1.2fr_1fr] md:p-10"
      >
        <div>
          <h3 className="font-display text-2xl font-extrabold sm:text-3xl md:text-[32px]">
            Tap Into The Network
          </h3>
          <p className="mt-3 max-w-md text-[14.5px] text-muted">
            We don&apos;t broadcast every move to the public. Open submission
            windows, platform updates, and new recording calls go straight to
            our trusted feed. Get inside the room and stay tuned in.
          </p>
          <a
            href="#"
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-bg py-2.5 pl-3 pr-5 font-semibold text-white ring-1 ring-line transition hover:ring-brand"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25D366]">
              <Phone size={16} />
            </span>
            <span className="text-sm leading-tight">
              Message us on WhatsApp
              <small className="block text-[11px] font-normal opacity-70">
                For more info & options
              </small>
            </span>
            <ArrowUpRight size={16} className="opacity-60" />
          </a>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="grid aspect-square w-full max-w-[240px] place-items-center rounded-2xl bg-gradient-to-br from-panel-2 to-bg">
            <Smartphone size={90} className="text-brand" strokeWidth={1.3} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
