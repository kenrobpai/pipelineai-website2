"use client";

import { motion } from "framer-motion";

const CALENDLY_URL =
  "https://calendly.com/kendallrobinson-pipelineai/30min?hide_gdpr_banner=1&background_color=ffffff&text_color=1e293b&primary_color=2563eb";

export default function CalendlyEmbed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="overflow-hidden rounded-2xl border border-slate-200/20 bg-white shadow-2xl"
    >
      <iframe
        src={CALENDLY_URL}
        title="Book a Strategy Call with PipelineAI"
        className="w-full border-0"
        style={{ minHeight: "650px", height: "70vh", maxHeight: "800px" }}
        loading="lazy"
      />
    </motion.div>
  );
}
