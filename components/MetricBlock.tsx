"use client";

import { motion } from "framer-motion";

interface MetricBlockProps {
  value: string;
  label: string;
  index?: number;
}

export default function MetricBlock({
  value,
  label,
  index = 0,
}: MetricBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card glow-border group p-6 text-center transition-all hover:shadow-neon"
    >
      <p className="text-2xl font-bold text-gradient-blue sm:text-3xl">{value}</p>
      <p className="mt-2 text-sm text-slate-400">{label}</p>
    </motion.div>
  );
}
