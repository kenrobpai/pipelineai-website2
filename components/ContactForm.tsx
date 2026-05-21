"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      onSubmit={handleSubmit}
      className="glass-card space-y-4 p-6 sm:p-8"
    >
      {submitted ? (
        <p className="py-8 text-center text-slate-300">
          Thank you! We&apos;ll be in touch shortly.
        </p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                className="input-field"
                placeholder="John Smith"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">
                Company
              </label>
              <input
                type="text"
                name="company"
                required
                className="input-field"
                placeholder="Your Company"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                className="input-field"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                className="input-field"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">
              Message
            </label>
            <textarea
              name="message"
              required
              rows={4}
              className="input-field resize-none"
              placeholder="Tell us about your pipeline goals..."
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary w-full sm:w-auto"
          >
            Send Message
            <Send className="h-4 w-4" />
          </motion.button>
        </>
      )}
    </motion.form>
  );
}
