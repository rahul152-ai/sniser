"use client";

import { motion } from "framer-motion";
import {
  Headphones,
  Puzzle,
  SlidersHorizontal,
  Globe,
  CircleDollarSign,
  LucideIcon,
} from "lucide-react";

type Variant = "dark" | "green" | "light";

interface Step {
  num: number;
  title: string;
  bold: string;
  body: string;
  icon: LucideIcon;
  variant: Variant;
  reverse?: boolean;
}

const STEPS: Step[] = [
  {
    num: 1,
    title: "CONTACT",
    bold: "SNISER",
    body: "It starts with a pitch. Send us your details, your unreleased cuts, a breakdown of your style, and your social links. We don't sign everyone. Our team reviews your catalog to gauge your raw potential and figure out exactly how your sound fits into the Sniser audience.",
    icon: Headphones,
    variant: "dark",
  },
  {
    num: 2,
    title: "EXCLUSIVE",
    bold: "CONTENT AGREEMENT",
    body: "If we like the music, we walk in. We sit down and draft a straightforward agreement; a simple, no-nonsense pact to build, record, and drop exclusive music meant strictly for release on the Sniser platform.",
    icon: Puzzle,
    variant: "green",
    reverse: true,
  },
  {
    num: 3,
    title: "STUDIO",
    bold: "PRODUCTION & MIXING",
    body: "Time to hit the lab. We plug you into our network of partner recording studios. You get a professional-tooling environment and work with top-tier engineers to make sure the record hits as hard as it should. The best part? Sniser covers all the production costs.",
    icon: SlidersHorizontal,
    variant: "light",
  },
  {
    num: 4,
    title: "EXCLUSIVE",
    bold: "PLATFORM RELEASE",
    body: "The drop. Your album goes live exclusively on the Sniser platform. While the music lives securely on our site, our marketing team goes to work. We blast promotional teasers across TikTok, Instagram, and YouTube. We build the hype on mainstream socials and drag all that traffic directly to your release.",
    icon: Globe,
    variant: "dark",
    reverse: true,
  },
  {
    num: 5,
    title: "REVENUE",
    bold: "GENERATION & PROFIT SHARE",
    body: "Attention turns into capital. Fans purchase direct access to your exclusive content right on Sniser. The revenue that comes in is split between you and the platform based on the exact percentages we agreed on at the start. No gatekeepers. No middlemen. You get paid for your art.",
    icon: CircleDollarSign,
    variant: "green",
  },
];

const variantStyles: Record<Variant, string> = {
  dark: "bg-transparent text-white",
  green: "bg-brand text-bg rounded-2xl",
  light: "bg-[#f3f4ee] text-bg rounded-2xl",
};

const numBoxStyles: Record<Variant, string> = {
  dark: "bg-brand text-bg",
  green: "bg-bg text-brand",
  light: "bg-transparent text-bg border border-bg",
};

const boldStyles: Record<Variant, string> = {
  dark: "text-brand",
  green: "text-bg",
  light: "text-bg",
};

const bodyStyles: Record<Variant, string> = {
  dark: "text-muted",
  green: "text-bg/85",
  light: "text-bg/80",
};

export default function HowItWorks() {
  return (
    <section className="bg-bg">
      <div className="mx-auto max-w-page px-5 py-16 md:py-20">
        <h2 className="text-center font-display text-3xl font-extrabold sm:text-4xl md:text-[38px]">
          How It Works
        </h2>
        <div className="mx-auto mt-2 mb-12 h-[3px] w-14 rounded-full bg-brand" />

        <div className="space-y-6">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isMediaFirst = !s.reverse;
            return (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className={`grid items-center gap-8 p-6 md:gap-10 md:p-9 ${
                  variantStyles[s.variant]
                } ${
                  s.variant === "dark"
                    ? "border-b border-line py-12"
                    : ""
                } md:grid-cols-[1fr_1.2fr]`}
              >
                {/* Media */}
                <div
                  className={`grid place-items-center ${
                    isMediaFirst ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <div
                    className={`grid aspect-[5/3] w-full place-items-center rounded-2xl ${
                      s.variant === "dark"
                        ? "bg-gradient-to-br from-panel-2 to-panel"
                        : "bg-black/10"
                    }`}
                  >
                    <Icon
                      size={70}
                      strokeWidth={1.3}
                      className={s.variant === "dark" ? "text-brand" : "text-bg"}
                    />
                  </div>
                </div>

                {/* Text */}
                <div
                  className={`${isMediaFirst ? "md:order-2" : "md:order-1"}`}
                >
                  <div
                    className={`mb-3.5 inline-grid h-10 w-10 place-items-center rounded-lg font-display text-lg font-extrabold ${
                      numBoxStyles[s.variant]
                    }`}
                  >
                    {s.num}
                  </div>
                  <h3 className="font-display text-xl font-bold sm:text-2xl md:text-[26px]">
                    {s.title}{" "}
                    <span className={boldStyles[s.variant]}>{s.bold}</span>
                  </h3>
                  <p
                    className={`mt-3.5 max-w-xl text-[14.5px] ${
                      bodyStyles[s.variant]
                    }`}
                  >
                    {s.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
