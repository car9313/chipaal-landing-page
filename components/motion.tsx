import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

/** Fade-in + slide-up reveal disparado al entrar en viewport (una sola vez). */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

/** Contenedor con stagger de 70ms para sus hijos. */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07 },
  },
};

/** Hijo de un contenedor con stagger: fade-in + slide-up de 15px. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

/** Micro-interacción compartida de botones CTA: hover scale + tap. */
export function CtaMotion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      style={{ display: "inline-flex", borderRadius: "9999px" }}
    >
      {children}
    </motion.div>
  );
}
