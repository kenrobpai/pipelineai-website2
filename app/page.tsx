"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  Target,
  Sparkles,
  Bot,
  CalendarCheck,
} from "lucide-react";
import HeroDashboard from "@/components/HeroDashboard";
import FeatureCard from "@/components/FeatureCard";
import MetricBlock from "@/components/MetricBlock";
import GlowingWave from "@/components/GlowingWave";

const trustedBy = [
  "TECHNOVA SOLUTIONS",
  "INFRAEDGE TECHNOLOGIES",
  "NEXUS SYSTEMS",
  "CYBERNEX DIGITAL",
  "VELOCITY IT SOLUTIONS",
  "APEXA TECHNOLOGIES",
];

const features = [
  {
    icon: Target,
    title: "Precision Targeting",
    description:
      "AI identifies your ideal buyers using intent signals, firmographics, and behavioral data—so every outreach lands with the right decision-makers.",
  },
  {
    icon: Sparkles,
    title: "Hyper-Personalization",
    description:
      "Every message is tailored with AI-driven insights about each prospect's company, role, and pain points for higher engagement.",
  },
  {
    icon: Bot,
    title: "Intelligent Automation",
    description:
      "Multi-channel sequences run 24/7 across email and LinkedIn, optimizing timing and follow-ups without manual effort.",
  },
  {
    icon: CalendarCheck,
    title: "Qualified Meetings",
    description:
      "We deliver booked calls with prospects who match your ICP and are ready to explore solutions—not just vanity metrics.",
  },
];

const metrics = [
  { value: "3X", label: "More Qualified Leads" },
  { value: "80%", label: "Less Manual Prospecting" },
  { value: "24/7", label: "Automated Outreach" },
  { value: "ROI", label: "Focused Built for Scale" },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              AI-POWERED PIPELINE GROWTH FOR IT FIRMS
            </p>
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Turn AI Into Your Most Reliable Sales Channel
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              PipelineAI helps IT companies consistently book qualified sales
              meetings using intelligent outbound automation, predictive
              targeting, and personalized AI-driven outreach.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/services" className="btn-primary">
                Book Your Growth Strategy Call
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-secondary">
                <Play className="h-4 w-4 fill-current" />
                See How It Works
              </Link>
            </div>
          </motion.div>

          <HeroDashboard />
        </div>
      </section>

      {/* Trusted By */}
      <section className="border-y border-blue-500/10 bg-navy-900/30 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-slate-500">
            Trusted By
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {trustedBy.map((name) => (
              <span
                key={name}
                className="text-[10px] font-semibold tracking-wider text-slate-500 sm:text-xs"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Intelligent Outreach. Predictable Pipeline. Sustainable Growth.
          </h2>
          <p className="mt-4 text-slate-400">
            Traditional cold outreach is slow, generic, and ignored. AI changes
            the game by identifying ideal buyers, personalizing outreach at
            scale, and engaging prospects at the exact moment they&apos;re ready.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </section>

      {/* Metrics */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <MetricBlock key={metric.label} {...metric} index={i} />
          ))}
        </div>
        <GlowingWave />
      </section>
    </main>
  );
}
