import type { Metadata } from "next";
import Image from "next/image";
import { BarChart3, Cpu, Rocket } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description: "Built by a Founder Who Understands Growth",
};

const pillars = [
  { icon: BarChart3, title: "Data-Driven Strategies" },
  { icon: Cpu, title: "AI-Powered Systems" },
  { icon: Rocket, title: "Results That Scale" },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <PageHeader
        title="About"
        subtitle="Built by a Founder Who Understands Growth"
      />

      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5 leading-relaxed text-slate-400">
          <p className="font-medium text-white">
            Hi, I&apos;m Kendall Robinson, founder of PipelineAI.
          </p>
          <p>
            I built PipelineAI to solve a problem I saw firsthand—IT firms with
            incredible solutions but inconsistent pipeline. By combining AI,
            data, and proven outbound strategies, we help IT companies
            consistently connect with the right decision-makers and grow revenue
            predictably.
          </p>
          <p>
            Our mission is simple: help IT firms build predictable pipeline and
            achieve sustainable growth.
          </p>

          <div className="flex flex-wrap gap-8 pt-6">
            {pillars.map(({ icon: Icon, title }) => (
              <div
                key={title}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 shadow-neon-sm">
                  <Icon className="h-5 w-5 text-blue-400" />
                </div>
                <span className="text-xs font-medium text-slate-300">
                  {title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card glow-border overflow-hidden p-2">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-xl bg-navy-950">
            <Image
              src="/kendall-robinson.jpg"
              alt="Kendall Robinson — Founder, PipelineAI"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 400px"
              priority
            />
          </div>
          <div className="mt-4 px-2 pb-2 text-center">
            <p className="font-semibold text-white">Kendall Robinson</p>
            <p className="text-sm text-blue-400">Founder, PipelineAI</p>
          </div>
        </div>
      </div>
    </main>
  );
}
