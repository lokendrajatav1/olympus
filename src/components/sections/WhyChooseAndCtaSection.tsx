"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Clock,
  TrendingUp,
  UserCheck,
  Utensils,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Tilt3DCard } from "@/components/motion/Tilt3DCard";
import { buildWhatsAppUrl } from "@/lib/olympus-data";

const WHY_ITEMS = [
  {
    title: "Guided From Day One",
    description: "Beginners get free starter workout plans and form help.",
    icon: UserCheck,
  },
  {
    title: "Simple Diet Guidance",
    description: "Easy Indian home-meal and protein tips for faster results.",
    icon: Utensils,
  },
  {
    title: "Goal & Progress Check-Ins",
    description: "Track your weight, strength, and body goals every week.",
    icon: TrendingUp,
  },
  {
    title: "Open Morning & Evening",
    description: "Train anytime between 5:30 AM to 10:30 PM with zero rush.",
    icon: Clock,
  },
];

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".why-heading-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 86%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });

      gsap.from(".why-row-reveal", {
        x: -28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-grid-trigger",
          start: "top 85%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });

      gsap.from(".why-card-reveal", {
        y: 44,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-grid-trigger",
          start: "top 84%",
          end: "bottom 12%",
          toggleActions: "play none restart reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const trialUrl = buildWhatsAppUrl(
    "Hi Olympus Arena! I want to start training and book a free trial at Scheme No 94, Indore."
  );

  return (
    <section
      ref={sectionRef}
      className="bg-black py-16 sm:py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="why-heading-reveal text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
          Why Choose Olympus Arena?
        </h2>

        <div className="why-grid-trigger mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 4 Feature Rows */}
          <div className="space-y-6 lg:col-span-5">
            {WHY_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="why-row-reveal flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#DC2626] to-[#7F0E0E] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base leading-relaxed text-zinc-200">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Pop-Out Athlete Feature Card */}
          <div className="why-card-reveal pt-10 lg:col-span-7 lg:pt-8">
            <Tilt3DCard maxTilt={4}>
              <div className="relative rounded-[30px] bg-[#0B0B0E] px-7 pt-9 pb-0 sm:px-10 sm:pt-11 text-white">
                <div className="grid grid-cols-1 items-end gap-6 sm:grid-cols-12">
                  {/* Card Left Copy */}
                  <div className="pb-9 sm:col-span-7 sm:pb-11">
                    <h3 className="text-3xl font-black tracking-tight leading-[1.08] text-white sm:text-4xl">
                      Train Hard.
                      <br />
                      Stay Consistent.
                      <br />
                      <span className="text-[#DC2626]">See Results.</span>
                    </h3>

                    <p className="mt-4 max-w-sm text-sm sm:text-base leading-relaxed text-zinc-200">
                      Our certified trainers and modern equipment help you get
                      into your best shape.
                    </p>

                    <a
                      href={trialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#DC2626] px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white transition-all hover:bg-[#EF4444]"
                    >
                      <span>Claim Free Trial</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>

                  {/* Card Right Transparent Athlete Popping Out Above Top Edge */}
                  <div className="relative h-[300px] sm:col-span-5 sm:h-[380px] lg:-mt-24">
                    <Image
                      src="/images/why-man-cutout.png"
                      alt="Olympus Arena fitness athlete"
                      fill
                      sizes="(max-width: 640px) 100vw, 320px"
                      className="object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)]"
                    />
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

export function StartTodayCtaSection() {
  const ctaRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !ctaRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".start-cta-card", {
        y: 44,
        scale: 0.98,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 86%",
          end: "bottom 10%",
          toggleActions: "play none restart reverse",
        },
      });
    }, ctaRef);

    return () => ctx.revert();
  }, []);

  const joinNowUrl = buildWhatsAppUrl(
    "Hi Olympus Arena! I want to join now and book my free trial workout at Scheme No 94, Indore."
  );

  return (
    <section ref={ctaRef} className="bg-black py-10 sm:py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="start-cta-card relative overflow-hidden rounded-[32px] bg-[#060608] text-white">
          {/* Subtle Diagonal Crimson Lines */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-2/3 overflow-hidden sm:block">
            <div className="absolute top-0 right-[26%] h-[140%] w-[2px] -rotate-25 bg-[#DC2626]/70" />
            <div className="absolute top-0 right-[6%] h-[140%] w-[2px] -rotate-25 bg-[#DC2626]/70" />
          </div>

          <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Copy & Join Now Button */}
            <div className="p-8 sm:p-12 lg:col-span-6">
              <h2 className="text-3xl font-black tracking-tight leading-[1.05] text-white sm:text-4xl lg:text-5xl">
                Start Today.
                <br />
                Stronger Tomorrow.
              </h2>

              <p className="mt-4 max-w-sm text-sm sm:text-base leading-relaxed text-zinc-200">
                Try a free workout first at Scheme No 94, Indore. No pressure,
                no joining fee.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={joinNowUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#DC2626] px-7 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white transition-all hover:bg-[#EF4444] active:scale-[0.98]"
                >
                  <span>Book Free Trial</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <a
                  href="tel:+919981198106"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-black transition-transform hover:scale-[1.02]"
                >
                  <span>Call 9981198106</span>
                </a>
              </div>
            </div>

            {/* Right Seamless Athlete Dumbbell Row */}
            <div className="relative h-[260px] w-full sm:h-[320px] lg:col-span-6 lg:h-[360px]">
              <Image
                src="/images/cta-man-row.jpg"
                alt="Athlete performing one-arm dumbbell row at Olympus Arena"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover object-center mix-blend-lighten"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060608] via-transparent to-[#060608]/35" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
