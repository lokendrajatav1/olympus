"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Tilt3DCard } from "@/components/motion/Tilt3DCard";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  buildWhatsAppUrl,
  FAQ_ITEMS,
  MEMBERSHIP_TIERS,
} from "@/lib/olympus-data";

export function MembershipAndFaqSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".membership-heading-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".membership-grid-trigger",
          start: "top 88%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });

      gsap.from(".membership-card-reveal", {
        y: 44,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".membership-grid-trigger",
          start: "top 85%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });

      gsap.from(".faq-left-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".faq-trigger",
          start: "top 86%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });

      gsap.from(".faq-item-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".faq-trigger",
          start: "top 85%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeFaq = FAQ_ITEMS[openFaqIndex];

  return (
    <section
      id="membership"
      ref={sectionRef}
      className="bg-black py-16 sm:py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Membership Pricing Section: 1M / 3M / 6M / Yearly */}
        <div className="membership-grid-trigger">
          <div className="membership-heading-reveal text-center">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Simple gym membership plans
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-zinc-200">
              Every plan gives full access to all gym machines, cardio, spin
              studio, and trainer guidance at Scheme No 94, Indore.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-7 xl:grid-cols-4">
            {MEMBERSHIP_TIERS.map((tier) => {
              const isFeatured = Boolean(tier.featured);
              const waUrl = buildWhatsAppUrl(tier.whatsappMessage);

              return (
                <div key={tier.id} className="membership-card-reveal relative">
                  <Tilt3DCard maxTilt={5}>
                    <div className="relative h-full">
                      {tier.badge && (
                        <span
                          className={`absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider shadow-lg ${
                            isFeatured
                              ? "bg-white text-[#7F0E0E]"
                              : "bg-[#DC2626] text-white"
                          }`}
                        >
                          {tier.badge}
                        </span>
                      )}

                      <div
                        className={`group relative flex h-full min-h-[390px] sm:min-h-[440px] flex-col justify-between overflow-hidden rounded-[28px] px-6 pt-10 pb-7 text-white ${
                          isFeatured
                            ? "bg-gradient-to-br from-[#9E1118] via-[#73090E] to-[#3B0407]"
                            : "bg-[#0B0B0E]"
                        }`}
                      >
                        {/* Top Plan Title & Price (Aligned across all 4 cards) */}
                        <div>
                          <div className="text-center">
                            <h3 className="text-xl font-extrabold tracking-tight text-white">
                              {tier.duration}
                            </h3>

                            {/* Price */}
                            <div className="mt-4 flex items-baseline justify-center gap-1.5">
                              <span className="text-4xl font-black tracking-tight text-white">
                                {tier.price}
                              </span>
                              <span className="text-sm font-medium text-zinc-200">
                                {tier.perPeriod}
                              </span>
                            </div>

                            <p
                              className={`mt-2 text-xs font-semibold ${
                                isFeatured ? "text-red-100" : "text-zinc-200"
                              }`}
                            >
                              {tier.savingsNote}
                            </p>
                          </div>

                          {/* Included Features */}
                          <ul className="mt-7 space-y-3">
                            {tier.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2.5 text-sm leading-snug text-zinc-100"
                              >
                                <span
                                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                    isFeatured
                                      ? "bg-white text-[#7F0E0E]"
                                      : "bg-[#DC2626] text-white"
                                  }`}
                                >
                                  <Check className="h-3 w-3 stroke-[3]" />
                                </span>
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Bottom CTA */}
                        <div className="mt-8 flex items-center justify-between gap-2">
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-3 text-[11px] font-extrabold uppercase tracking-wide transition-all ${
                              isFeatured
                                ? "bg-white text-[#7F0E0E] hover:bg-zinc-100"
                                : "bg-[#DC2626] text-white hover:bg-[#EF4444]"
                            }`}
                          >
                            <WhatsAppIcon
                              className={`h-4 w-4 shrink-0 ${
                                isFeatured
                                  ? "text-[#16A34A]"
                                  : "text-emerald-300"
                              }`}
                            />
                            <span>{tier.ctaLabel}</span>
                          </a>

                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${tier.duration} WhatsApp inquiry`}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-300 group-hover:scale-110"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center">
            <p className="text-xs sm:text-sm text-zinc-200">
              Not sure yet? Book a 100% Free Trial Workout before joining.
              Student &amp; couple offers available on WhatsApp{" "}
              <strong className="text-white">9981198106</strong>.
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hi Olympus Arena! I want to book a Free Trial Workout before choosing a plan."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#DC2626] hover:text-white"
            >
              <span>Book Free Trial First</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Interactive FAQ Section */}
        <div id="faq" className="faq-trigger scroll-mt-24 pt-20 sm:pt-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="faq-left-reveal lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-200">
                FAQ
              </p>
              <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-[-0.03em] text-white sm:text-4xl">
                Your questions
                <br />
                our answers
              </h2>

              <div className="mt-7 flex items-center gap-5">
                <div className="overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeFaq.id}
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -18, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="block font-mono text-5xl font-extrabold tracking-tighter text-white sm:text-6xl"
                    >
                      /{activeFaq.id}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <div className="relative h-20 w-36 overflow-hidden rounded-2xl bg-[#0B0B0E]">
                  <Image
                    src="/images/dumbbell-purest.jpg"
                    alt="Olympus Arena dumbbell"
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>
              </div>

              <p className="mt-6 text-sm sm:text-base leading-relaxed text-zinc-200">
                {activeFaq.answer}
              </p>
            </div>

            {/* Clean Dark Accordion List */}
            <div className="lg:col-span-7 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = idx === openFaqIndex;
                return (
                  <div
                    key={item.id}
                    className={`faq-item-reveal overflow-hidden rounded-2xl transition-colors duration-300 ${
                      isOpen
                        ? "bg-gradient-to-r from-[#991B1B] to-[#6B090D] text-white"
                        : "bg-[#0B0B0E] text-white hover:bg-[#141418]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
                    >
                      <span className="text-sm font-bold sm:text-base">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                          isOpen
                            ? "bg-white/20 text-white"
                            : "bg-white/10 text-zinc-200"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm sm:text-base leading-relaxed text-white">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
