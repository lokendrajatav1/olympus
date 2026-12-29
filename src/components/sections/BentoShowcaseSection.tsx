"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Tilt3DCard } from "@/components/motion/Tilt3DCard";
import { OlympusDumbbell3D } from "@/components/three/OlympusDumbbell3D";
import { buildWhatsAppUrl, GYM_GALLERY } from "@/lib/olympus-data";

export function BentoShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<
    (typeof GYM_GALLERY)[number] | null
  >(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".bento-training-card", {
        y: 44,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".bento-training-trigger",
          start: "top 86%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });

      gsap.from(".bento-gallery-card", {
        y: 40,
        scale: 0.96,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".bento-gallery-trigger",
          start: "top 86%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });

      gsap.from(".bento-strength-trigger", {
        y: 48,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".bento-strength-trigger",
          start: "top 86%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="bg-black py-12 sm:py-20 text-white"
    >
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        {/* Training Split */}
        <div className="bento-training-trigger">
          <h2 className="mb-6 text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
            Workouts made for your goals.
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Crimson Kettlebell Card */}
            <div className="bento-training-card">
              <Tilt3DCard maxTilt={5}>
              <div className="group relative h-[340px] sm:h-[460px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#8B0E14] to-[#3B0407] text-white">
                <Image
                  src="/images/kettlebell-crimson.jpg"
                  alt="Matte black kettlebell on crimson backdrop"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="text-2xl font-bold tracking-tight">
                    Personal Training
                  </h3>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-zinc-200 sm:text-base">
                    1-on-1 weight loss, muscle gain, and daily fitness coaching
                    made for you.
                  </p>
                </div>
              </div>
            </Tilt3DCard>
            </div>

            {/* Dark Conditioning Card */}
            <div className="bento-training-card">
            <Tilt3DCard maxTilt={5}>
              <div className="group relative h-[340px] sm:h-[460px] overflow-hidden rounded-[28px] bg-[#0B0B0E] text-white">
                <Image
                  src="/images/athlete-conditioning.jpg"
                  alt="Athletic conditioning and free weights at Olympus Arena"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="text-2xl font-bold tracking-tight">
                    Modern Strength Floor
                  </h3>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-zinc-200 sm:text-base">
                    Heavy dumbbells, cable machines, and cardio zones built for
                    steady results.
                  </p>
                </div>
              </div>
            </Tilt3DCard>
            </div>
          </div>
        </div>

        {/* Large Real Gym Floor Showcase Cards (Inside Olympus Arena, Indore) */}
        <div className="bento-gallery-trigger pt-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
              Inside Olympus Arena
            </h3>
            <a
              href={buildWhatsAppUrl(
                "Hi Olympus Arena! I want to visit the gym floor and try a free workout at Scheme No 94, Indore."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#DC2626] hover:text-white"
            >
              <span>Visit Gym in Person</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GYM_GALLERY.map((photo, index) => {
              const isWideLast = index === GYM_GALLERY.length - 1;
              return (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className={`bento-gallery-card group relative overflow-hidden rounded-[26px] bg-[#0B0B0E] text-left focus:outline-none ${
                    isWideLast
                      ? "h-64 sm:col-span-2 lg:col-span-3 sm:h-[400px]"
                      : "h-72 sm:h-96"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={`Olympus Arena, ${photo.title}`}
                    fill
                    sizes={
                      isWideLast
                        ? "(max-width: 1024px) 100vw, 1200px"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute right-5 bottom-4 left-5 text-base font-bold text-white sm:text-lg">
                    {photo.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Showcase: STRENGTH IN ITS PUREST FORM. */}
        <div className="bento-strength-trigger pt-4">
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B0B0E] p-6 sm:p-10 text-white">
            <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="text-3xl font-extrabold uppercase tracking-[-0.02em] sm:text-4xl lg:text-[42px] lg:leading-none">
                Everything to build
                <br />
                real strength.
              </h2>
              <p className="max-w-xs text-sm leading-relaxed text-zinc-200 sm:text-base">
                Clean equipment, helpful trainers, and simple routines for your
                strongest self.
              </p>
            </div>

            {/* Seamless Three.js Dumbbell Canvas on Pure Dark Stage */}
            <div className="relative mt-6 h-[290px] sm:h-[400px] overflow-hidden rounded-[24px] bg-black">
              <Image
                src="/images/dumbbell-purest.jpg"
                alt="Olympus Arena dark crimson floor"
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover opacity-20 mix-blend-luminosity pointer-events-none"
              />
              <OlympusDumbbell3D
                preset="30KG"
                equipment="dumbbell"
                className="relative z-10 h-full w-full"
              />

              {/* Seamless Black Notched CTA Cutout matching outer bg */}
              <div className="absolute right-0 bottom-0 z-20 rounded-tl-[24px] bg-[#0B0B0E] pt-3 pl-3">
                <a
                  href="#membership"
                  className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#EF4444]"
                >
                  <span>See Plans &amp; Fees</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Lightbox Modal for Real Gym Photos */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-[#0B0B0E] p-4"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-6 right-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/80 text-white hover:bg-[#DC2626]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative h-[520px] sm:h-[600px] w-full overflow-hidden rounded-2xl">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain bg-black"
                />
              </div>
              <p className="mt-3 px-2 pb-1 text-center text-sm font-bold text-white">
                {selectedPhoto.title}, Olympus Arena, Indore
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
