"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppUrl, GYM_INFO } from "@/lib/olympus-data";

export function LocationAndFooterSection() {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".footer-col-reveal", {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 88%",
          end: "bottom 10%",
          toggleActions: "play none restart reverse",
        },
      });

      gsap.from(".watermark-letter", {
        y: -52,
        opacity: 0,
        duration: 0.55,
        stagger: 0.045,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".watermark-reveal",
          start: "top 96%",
          end: "bottom 5%",
          toggleActions: "play none restart reverse",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    "Hi Olympus Arena! I want to enquire about gym membership & timings at Scheme No 94, Indore."
  );

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative overflow-hidden bg-black pt-16 pb-24 md:pb-10 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12 md:items-center">
          {/* Official Crest Seamless on Pure Black Background */}
          <div className="footer-col-reveal md:col-span-5 flex items-center gap-4 sm:gap-5">
            <div className="relative h-20 w-24 sm:h-28 sm:w-36 shrink-0">
              <Image
                src="/images/olympus-logo.png"
                alt="Olympus Arena Gym Official Logo"
                fill
                sizes="(max-width: 640px) 96px, 144px"
                className="object-contain"
              />
            </div>
            <div>
              <h3 className="font-display text-2xl font-extrabold tracking-wider">
                OLYMPUS <span className="text-[#DC2626]">ARENA</span>
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-200">
                {GYM_INFO.tagline}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-col-reveal md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-200">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-100">
              <li>
                <a href="#home" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white">
                  Programs
                </a>
              </li>
              <li>
                <a href="#membership" className="hover:text-white">
                  Membership
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Direct WhatsApp CTA */}
          <div className="footer-col-reveal md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-200">
              Indore Location
            </p>
            <a
              href={GYM_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-zinc-100 transition-colors hover:text-[#DC2626]"
            >
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#DC2626]" />
              <span>{GYM_INFO.address}</span>
            </a>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9B1117] to-[#6B090D] px-5 py-2.5 text-xs font-bold text-white transition-all hover:brightness-110"
              >
                <WhatsAppIcon className="h-4 w-4 text-emerald-300" />
                <span>WhatsApp • {GYM_INFO.phoneRaw}</span>
              </a>

              <a
                href={GYM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span>Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Social Media Icons */}
            <div className="mt-4 flex items-center gap-3">
              <a
                href={GYM_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Olympus Arena Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#111114] text-white transition-colors hover:bg-[#DC2626]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href={GYM_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Olympus Arena Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#111114] text-white transition-colors hover:bg-[#DC2626]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.3v8h3.2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Giant Red Gradient Watermark Typography (Letter-by-letter drop) */}
        <div className="watermark-reveal pt-6 select-none overflow-hidden">
          <p
            aria-label="OLYMPUS ARENA"
            className="font-display flex justify-center text-[11vw] sm:text-[9.5vw] lg:text-[114px] font-black leading-[0.92] tracking-tight"
          >
            {"OLYMPUS ARENA".split("").map((char, idx) => (
              <span
                key={idx}
                className="watermark-letter inline-block bg-gradient-to-b from-[#EF4444] via-[#B91C1C] to-[#260305] bg-clip-text text-transparent"
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-200">
          <p>© {new Date().getFullYear()} Olympus Arena Gym, Indore.</p>
          <p>291 EB • Behind Bombay Chemist • Scheme No 94 Sector EB</p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href="https://www.shreezatech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white underline underline-offset-4 transition-colors hover:text-[#DC2626]"
            >
              ShreezaTech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
