import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-blue-500/15 bg-navy-950/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              AI-powered pipeline growth for IT firms. Predictable meetings,
              sustainable revenue.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="transition-colors hover:text-blue-400">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-blue-400"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-blue-400"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-blue-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href="mailto:kendallrobinson@pipelineai.us"
                  className="flex items-center gap-2 transition-colors hover:text-blue-400"
                >
                  <Mail className="h-4 w-4 text-blue-500" />
                  kendallrobinson@pipelineai.us
                </a>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-blue-400"
                >
                  Book a Strategy Call
                </Link>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-blue-400"
                >
                  <Linkedin className="h-4 w-4 text-blue-500" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-blue-500/10 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} PipelineAI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
