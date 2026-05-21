import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Mail } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description: "Let's Build Your Pipeline",
};

export default function ContactPage() {
  return (
    <>
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <PageHeader
          title="Contact"
          subtitle="Let's Build Your Pipeline"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-8 leading-relaxed text-slate-400">
              Ready to generate more qualified meetings and grow your pipeline
              with AI? Let&apos;s talk.
            </p>

            <ul className="space-y-6">
              <li>
                <a
                  href="mailto:kendallrobinson@pipelineai.us"
                  className="group flex items-start gap-3 text-slate-300 transition-colors hover:text-blue-400"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
                  <span>kendallrobinson@pipelineai.us</span>
                </a>
              </li>
              <li>
                <Link
                  href="/services"
                  className="group flex items-start gap-3 transition-colors hover:text-blue-400"
                >
                  <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
                  <div>
                    <p className="font-medium text-white group-hover:text-blue-400">
                      Book a Strategy Call
                    </p>
                    <p className="text-sm text-slate-500">
                      Schedule time that works for you.
                    </p>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-blue-400" />
                </Link>
              </li>
            </ul>
          </div>

          <ContactForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
