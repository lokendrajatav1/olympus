"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function Tilt3DCard({
  children,
  className = "",
}: Tilt3DCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={`h-full ${className}`}
    >
      {children}
    </motion.div>
  );
}
