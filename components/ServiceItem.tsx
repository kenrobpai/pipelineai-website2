"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ServiceItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
}

export default function ServiceItem({
  icon: Icon,
  title,
  description,
  index = 0,
}: ServiceItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex gap-4 rounded-xl border border-blue-500/15 bg-navy-900/40 p-5 transition-all hover:border-blue-500/35 hover:bg-navy-900/60"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-600/15">
        <Icon className="h-5 w-5 text-blue-400" />
      </div>
      <div>
        <h3 className="font-semibold text-white">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-400">{description}</p>
      </div>
    </motion.div>
  );
}
