"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-blue-500/10 bg-navy-950/70 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Logo />

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-white ${
                    isActive
                      ? "nav-link-active text-white"
                      : "text-slate-400"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="/services"
            className="btn-primary hidden whitespace-nowrap px-4 py-2.5 text-xs sm:inline-flex sm:px-5 sm:text-sm"
          >
            Book Strategy Call
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Mobile nav */}
        <div className="flex items-center gap-3 md:hidden">
          <Link href="/services" className="btn-primary px-3 py-2 text-xs">
            Book Call
          </Link>
        </div>
      </nav>

      {/* Mobile links row */}
      <div className="flex justify-center gap-6 border-t border-blue-500/10 px-4 py-2 md:hidden">
        {navLinks.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs font-medium ${
                isActive ? "text-blue-400" : "text-slate-500"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </motion.header>
  );
}
