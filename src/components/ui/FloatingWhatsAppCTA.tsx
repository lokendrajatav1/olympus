"use client";

import { motion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppUrl, GYM_INFO } from "@/lib/olympus-data";

export function FloatingWhatsAppCTA() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setVisible(latest > 260);
    });
    return () => unsubscribe();
  }, [scrollY]);

  const whatsappHref = buildWhatsAppUrl(
    "Hi Olympus Arena! I want to enquire about membership & trial sessions at Scheme No 94, Indore."
  );

  return (
    <>
      {/* Mobile Bottom Dual-Pill Bar (WhatsApp Booking + Call Now) */}
      <div className="fixed inset-x-0 bottom-0 z-50 bg-gradient-to-t from-black via-black/90 to-transparent px-3 pt-3 pb-3 md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#109B54] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/40 transition-transform active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-white" />
            <span>WhatsApp Booking</span>
          </a>

          <a
            href={`tel:+91${GYM_INFO.phoneRaw}`}
            className="inline-flex flex-[0.72] items-center justify-center whitespace-nowrap rounded-full bg-white px-4 py-3.5 text-sm font-bold text-black shadow-lg shadow-black/40 transition-transform active:scale-[0.98]"
          >
            <span>Call Now</span>
          </a>
        </div>
      </div>

      {/* Desktop Floating WhatsApp Icon Button */}
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Olympus Arena on WhatsApp"
        initial={false}
        animate={{
          opacity: visible ? 1 : 0,
          y: visible ? 0 : 20,
          scale: visible ? 1 : 0.9,
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        style={{ pointerEvents: visible ? "auto" : "none" }}
        className="fixed right-6 bottom-6 z-50 hidden md:inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-2xl shadow-black/50 transition-transform hover:scale-110 active:scale-95"
      >
        <span className="absolute inset-0 rounded-full bg-[#22C55E] animate-ping opacity-30" />
        <WhatsAppIcon className="relative h-7 w-7 text-white" />
      </motion.a>
    </>
  );
}
