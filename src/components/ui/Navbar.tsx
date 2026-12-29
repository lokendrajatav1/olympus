"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { buildWhatsAppUrl, GYM_INFO } from "@/lib/olympus-data";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV_LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "About", href: "#about" },
  { label: "Membership", href: "#membership" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    "Hi Olympus Arena! I want to book a Free Trial & enquire about membership at Scheme No 94, Indore."
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-black/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        {/* Seamless Logo Blending into Pure Black */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2 sm:gap-3 focus:outline-none"
        >
          <div className="relative h-10 w-12 sm:h-14 sm:w-16 shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/olympus-logo.png"
              alt="Olympus Arena Logo"
              fill
              sizes="(max-width: 640px) 48px, 64px"
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="whitespace-nowrap text-sm sm:text-lg font-extrabold tracking-tight text-white">
              OLYMPUS <span className="text-[#DC2626]">ARENA</span>
            </span>
            <span className="mt-0.5 whitespace-nowrap text-[9px] sm:text-[11px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.2em] text-zinc-200">
              Rise Like a God
            </span>
          </div>
        </a>

        {/* Clean Minimal Center Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/95 transition-colors hover:text-[#DC2626]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-wide text-white transition-colors hover:text-[#DC2626]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#22C55E]" />
            <span>{GYM_INFO.phoneRaw}</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#DC2626] px-3.5 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-[13px] font-extrabold uppercase tracking-wider text-white transition-all hover:bg-[#EF4444] active:scale-[0.98]"
          >
            <span className="sm:hidden">Free Trial</span>
            <span className="hidden sm:inline">Book Free Trial</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#111114] text-white md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden bg-black md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 pb-5 pt-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-[#111114] hover:text-[#DC2626]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#DC2626] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-emerald-300" />
                <span>WhatsApp {GYM_INFO.phoneRaw}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
