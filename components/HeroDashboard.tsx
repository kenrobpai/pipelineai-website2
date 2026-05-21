"use client";

import { motion } from "framer-motion";

export default function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="relative"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass-card glow-border overflow-hidden p-4 sm:p-5"
      >
        <div className="mb-4 flex items-center justify-between border-b border-blue-500/15 pb-3">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-red-500/80" />
            <div className="h-2 w-2 rounded-full bg-yellow-500/80" />
            <div className="h-2 w-2 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs font-medium text-slate-400">
            Pipeline Analytics
          </span>
        </div>

        <div className="mb-3 rounded-xl border border-blue-500/15 bg-navy-950/80 p-3">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-slate-500">
            Lead Growth
          </p>
          <svg viewBox="0 0 280 80" className="h-20 w-full">
            <defs>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,60 L40,55 L80,45 L120,50 L160,30 L200,25 L240,15 L280,10 L280,80 L0,80 Z"
              fill="url(#lineGrad)"
            />
            <path
              d="M0,60 L40,55 L80,45 L120,50 L160,30 L200,25 L240,15 L280,10"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="280" cy="10" r="4" fill="#60a5fa" />
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-transparent p-3">
            <p className="text-[10px] text-slate-400">Qualified Leads</p>
            <p className="mt-1 text-lg font-bold text-blue-400">3X</p>
            <p className="text-[10px] text-slate-500">More Qualified Leads</p>
          </div>

          <div className="rounded-xl border border-blue-500/20 bg-navy-950/60 p-3">
            <p className="text-[10px] text-slate-400">Meetings Booked</p>
            <p className="mt-1 text-2xl font-bold text-white">247</p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-blue-500/20 bg-navy-950/60 p-3">
            <div className="relative h-14 w-14 shrink-0">
              <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="rgba(59,130,246,0.15)"
                  strokeWidth="3"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3"
                  strokeDasharray="68 100"
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-blue-400">
                68%
              </span>
            </div>
            <div>
              <p className="text-[10px] text-slate-400">Response Rate</p>
              <p className="text-xs font-semibold text-white">68%</p>
            </div>
          </div>

          <div className="rounded-xl border border-blue-500/20 bg-navy-950/60 p-3">
            <p className="text-[10px] text-slate-400">Positive Replies</p>
            <p className="text-lg font-bold text-blue-400">4.2X</p>
            <div className="mt-2 flex h-8 items-end gap-1">
              {[40, 55, 45, 70, 60, 85, 75].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-to-t from-blue-600 to-blue-400"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="absolute -inset-1 -z-10 rounded-2xl bg-blue-500/20 blur-xl" />
    </motion.div>
  );
}
