"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = ["Video", "Audio", "Original", "Beats", "Explore Content"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-page items-center justify-between gap-5 px-5 py-3.5">
        {/* Logo */}
        <div className="flex items-center gap-2.5 font-display font-extrabold tracking-wide">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand to-green-700 text-bg">
            S
          </span>
          <span>SNISER</span>
        </div>

        {/* Desktop links */}
        <div className="hidden items-center gap-5 text-sm font-medium text-muted lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l} href="#" className="hover:text-white transition-colors">
              {l}
            </a>
          ))}
          <button className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-white hover:border-brand transition-colors">
            Advertise <ArrowUpRight size={14} />
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-white hover:border-brand transition-colors">
            Connect Global <ArrowUpRight size={14} />
          </button>
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-2">
          <button className="hidden rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-bg transition hover:brightness-105 sm:block">
            Sign up
          </button>
          <button className="hidden rounded-lg bg-panel-2 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 sm:block">
            Log in
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-lg text-white lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-line bg-panel lg:hidden">
          <div className="mx-auto flex max-w-page flex-col gap-1 px-5 py-4 text-sm">
            {NAV_LINKS.map((l) => (
              <a
                key={l}
                href="#"
                className="rounded-md px-2 py-2 text-muted hover:bg-panel-2 hover:text-white"
              >
                {l}
              </a>
            ))}
            <div className="mt-2 flex gap-2 sm:hidden">
              <button className="flex-1 rounded-lg bg-brand py-2 text-sm font-semibold text-bg">
                Sign up
              </button>
              <button className="flex-1 rounded-lg bg-panel-2 py-2 text-sm font-semibold">
                Log in
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
