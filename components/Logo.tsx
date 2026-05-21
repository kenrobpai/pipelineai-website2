import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${className}`}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 shadow-neon-sm transition-shadow group-hover:shadow-neon">
        <span className="relative z-10 text-lg font-bold text-white">P</span>
        <div className="absolute inset-0 rounded-lg bg-blue-400/30 opacity-0 blur-md transition-opacity group-hover:opacity-100" />
      </div>
      <div className="flex items-baseline gap-0.5 text-lg font-bold tracking-tight">
        <span className="text-white">PIPELINE</span>
        <span className="text-gradient-blue">AI</span>
      </div>
    </Link>
  );
}
