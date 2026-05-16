"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Phone, Mic } from "lucide-react";

export default function Hero() {
  return (
    <header className="overflow-hidden rounded-b-3xl bg-brand text-bg">
      <div className="mx-auto grid max-w-page items-center gap-8 px-5 py-14 md:grid-cols-[1.1fr_1fr] md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block rounded-md bg-bg px-3 py-1.5 text-[11px] font-bold tracking-[0.18em] text-brand">
            FOR ARTISTS
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl">
            <span className="underline decoration-bg decoration-[3px] underline-offset-[6px]">
              Money
            </span>{" "}
            For Your Music
          </h1>

          <p className="mt-5 max-w-xl text-[15.5px] text-bg/80">
            You bring the talent, we bring the backing. Sniser invests actual
            capital into your sound so you can play in the booth and out of
            the red. You keep creating. We handle the business. We grow
            together.
          </p>

          <motion.a
            href="#"
            whileHover={{ y: -2 }}
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-bg py-2.5 pl-3 pr-5 font-semibold text-white"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25D366] text-white">
              <Phone size={16} />
            </span>
            <span className="text-sm leading-tight">
              Message us on WhatsApp
              <small className="block text-[11px] font-normal opacity-70">
                For more info & options
              </small>
            </span>
            <ArrowUpRight size={16} className="opacity-60" />
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="flex items-end justify-center"
        >
          <div className="relative grid aspect-[4/5] w-full max-w-[420px] place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a]">
            <Mic size={120} className="text-brand" strokeWidth={1.2} />
            <span className="absolute bottom-4 left-4 text-xs font-medium text-white/60">
              {/* placeholder area for real artist photo */}
              Artist photo placeholder
            </span>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
