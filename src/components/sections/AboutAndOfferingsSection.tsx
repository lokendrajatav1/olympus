"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Tilt3DCard } from "@/components/motion/Tilt3DCard";
import { buildWhatsAppUrl, GYM_INFO, TESTIMONIALS } from "@/lib/olympus-data";

export function AboutAndOfferingsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-left-reveal", {
        y: 38,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-split-trigger",
          start: "top 88%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });

      gsap.from(".about-quote-reveal", {
        y: 44,
        scale: 0.96,
        opacity: 0,
        duration: 0.8,
        delay: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-split-trigger",
          start: "top 88%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeTestimonial = TESTIMONIALS[quoteIdx];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-black py-16 sm:py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="about-split-trigger grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="about-left-reveal lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-100">
                About Us
              </span>
              <a
                href={GYM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#DC2626]"
              >
                <span>Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px] lg:leading-[1.06]">
              Trusted by lifters across{" "}
              <span className="text-[#DC2626]">Scheme No 94, Indore.</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-zinc-200 sm:text-lg">
              Modern gym machines, heavy dumbbells, cardio, and helpful trainers
              at{" "}
              <strong className="font-semibold text-white">
                291 EB, behind Bombay Chemist, Indore
              </strong>
              .
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href={buildWhatsAppUrl(
                  "Hi Olympus Arena! I want to book a free gym visit at Scheme No 94, Indore."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-6 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#EF4444]"
              >
                <span>Book Free Gym Visit</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={GYM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-bold text-white underline underline-offset-4 hover:text-[#DC2626]"
              >
                Get Google Maps Directions
              </a>
            </div>
          </div>

          <div className="about-quote-reveal lg:col-span-6">
            <Tilt3DCard maxTilt={5}>
              <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#9E1118] via-[#760A10] to-[#3B0407] p-7 sm:p-10 text-white">
                <div className="flex justify-end">
                  <Quote className="h-9 w-9 text-white/30" />
                </div>

                <div className="mt-3 min-h-[115px]">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={quoteIdx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="text-base font-medium leading-relaxed text-white sm:text-lg"
                    >
                      &ldquo;{activeTestimonial.quote}&rdquo;
                    </motion.p>
                  </AnimatePresence>
                </div>

                <div className="mt-7 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-white">
                      {activeTestimonial.author}
                    </p>
                    <p className="text-xs text-red-100">
                      {activeTestimonial.role}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {TESTIMONIALS.map((item, idx) => (
                      <button
                        key={item.author}
                        type="button"
                        onClick={() => setQuoteIdx(idx)}
                        aria-label={`View quote by ${item.author}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === quoteIdx
                            ? "w-6 bg-white"
                            : "w-2 bg-white/35 hover:bg-white/65"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
