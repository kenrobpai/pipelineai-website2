import type { Metadata } from "next";
import ServicesContent from "@/components/ServicesContent";

export const metadata: Metadata = {
  title: "Services",
  description: "AI-Powered Outbound That Gets Results",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
