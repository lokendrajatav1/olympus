"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { buildWhatsAppUrl } from "@/lib/olympus-data";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageStageRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springCfg = { stiffness: 180, damping: 20, mass: 0.7 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [11, -11]),
    springCfg
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-13, 13]),
    springCfg
  );
  const shiftX = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-14, 14]),
    springCfg
  );
  const shiftY = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [-10, 10]),
    springCfg
  );

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = imageStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.to(".hero-parallax-img", {
        y: -48,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const trialWhatsAppUrl = buildWhatsAppUrl(
    "Hi Olympus Arena! I want to book a Free Trial at Scheme No 94, Indore."
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handleStageMove}
      onPointerLeave={handleStageLeave}
      className="relative flex min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] flex-col justify-between overflow-hidden bg-black text-white"
    >
      {/* Main Hero Grid on Pure #000000 Black */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-4 pb-12 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-6">
            <div className="hero-stagger inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-200">
              <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
              <span>Open 5:30 AM • Free Trial</span>
            </div>

            <h1 className="hero-stagger mt-4 sm:mt-5 text-[46px] font-black uppercase tracking-[-0.04em] leading-[0.94] text-white sm:text-7xl xl:text-[84px]">
              Push Your
              <br />
              <span className="text-[#DC2626]">Limits.</span>
            </h1>

            <p className="hero-stagger mt-5 max-w-md text-base leading-relaxed text-zinc-200 sm:text-lg">
              Build real strength and lose fat faster with guided workouts at{" "}
              <span className="font-semibold text-white">
                Olympus Arena, Scheme No 94, Indore
              </span>
              .
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-6">
              <a
                href={trialWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#DC2626] px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-white transition-all hover:bg-[#EF4444] active:scale-[0.98]"
              >
                <span>Book Free Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#membership"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:text-[#DC2626]"
              >
                <span>See Plans &amp; Fees</span>
                <ArrowDown className="h-4 w-4 text-[#DC2626]" />
              </a>
            </div>

            <p className="hero-stagger mt-6 text-xs sm:text-sm font-semibold text-zinc-200">
              Behind Bombay Chemist • Full Gym Access • No Hidden Fees
            </p>
          </div>

          {/* Right Interactive 3D Cutout Athletes on Pure Black */}
          <div
            ref={imageStageRef}
            style={{ perspective: 1100 }}
            className="hero-stagger hero-parallax-img relative lg:col-span-6"
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                x: shiftX,
                y: shiftY,
                transformStyle: "preserve-3d",
              }}
              className="relative mx-auto h-[340px] w-full will-change-transform sm:h-[490px] lg:h-[580px]"
            >
              <motion.div
                style={{ transform: "translateZ(42px)" }}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="relative h-full w-full"
              >
                <Image
                  src="/images/hero-athletes-duo.png"
                  alt="Olympus Arena athletes training with matte black dumbbells"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-contain object-center drop-shadow-[0_30px_48px_rgba(0,0,0,0.95)]"
                  priority
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
