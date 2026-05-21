"use client";

import {
  Brain,
  MessageSquare,
  Wand2,
  TrendingUp,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ServiceItem from "@/components/ServiceItem";
import CalendlyEmbed from "@/components/CalendlyEmbed";

const services = [
  {
    icon: Brain,
    title: "AI-Powered Lead Generation",
    description:
      "We identify and engage your ideal prospects using AI, intent data, and advanced targeting.",
  },
  {
    icon: MessageSquare,
    title: "Multi-Channel Outreach",
    description:
      "Email, LinkedIn, and more—coordinated sequences that increase response rates.",
  },
  {
    icon: Wand2,
    title: "Personalization at Scale",
    description:
      "Every message is customized using AI insights to drive more replies and meetings.",
  },
  {
    icon: TrendingUp,
    title: "Pipeline Growth Engine",
    description:
      "We deliver qualified meetings that turn into real pipeline and revenue.",
  },
];

export default function ServicesContent() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <PageHeader
        title="Services"
        subtitle="AI-Powered Outbound That Gets Results"
      />

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4">
          {services.map((service, i) => (
            <ServiceItem key={service.title} {...service} index={i} />
          ))}
        </div>

        <div>
          <CalendlyEmbed />
        </div>
      </div>
    </main>
  );
}
