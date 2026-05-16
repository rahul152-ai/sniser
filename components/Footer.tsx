import { Instagram, Facebook, Twitter, Linkedin } from "lucide-react";

const SITE_LINKS = [
  "Homepage",
  "How It Works",
  "Artist Services",
  "FAQs",
  "About Us",
  "Contact Us",
  "NFT Marketplace",
  "Sitemap",
];

const CORP_INFO = [
  "Sniser Ltd",
  "3rd Floor",
  "86-90 Paul Street",
  "London",
  "EC2A 4NE",
  "Registered in England and Wales (12345678)",
];

const SOCIALS = [
  { icon: Instagram, href: "#" },
  { icon: Facebook, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Linkedin, href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg pb-6 pt-14">
      <div className="mx-auto max-w-page px-5">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 font-display font-extrabold tracking-wide">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand to-green-700 text-bg">
                S
              </span>
              <span>SNISER</span>
            </div>
            <p className="my-4 max-w-xs text-[13.5px] text-muted">
              Sniser provides an innovative solution to protect artist
              creativity using blockchain technology.
            </p>
            <div className="flex gap-2.5">
              {SOCIALS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={s.href}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-panel text-white transition hover:border-brand hover:bg-brand hover:text-bg"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Site Links */}
          <div>
            <h4 className="mb-4 font-display text-[13px] font-bold tracking-[0.18em] text-white">
              SITE LINKS
            </h4>
            <ul className="grid gap-2.5 text-[13.5px] text-muted">
              {SITE_LINKS.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-brand transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Info */}
          <div>
            <h4 className="mb-4 font-display text-[13px] font-bold tracking-[0.18em] text-white">
              CORPORATE INFORMATION
            </h4>
            <ul className="grid gap-2.5 text-[13.5px] text-muted">
              {CORP_INFO.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-[12.5px] text-muted">
          <span>Copyright © 2026, Sniser Ltd. All Rights Reserved.</span>
          <span>support@sniser.com</span>
        </div>
      </div>
    </footer>
  );
}
