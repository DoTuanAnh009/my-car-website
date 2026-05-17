import Link from "next/link";
import { SlidersHorizontal, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0E14] text-foreground flex flex-col items-center justify-center px-6 text-center pt-20">
      
      {/* 404 Large Art */}
      <div className="relative mb-6">
        <h1 className="text-9xl font-black text-primary/10 select-none tracking-widest leading-none">
          404
        </h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <SlidersHorizontal className="w-12 h-12 text-primary animate-pulse shadow-glow rounded-full p-2 bg-primary-container" />
        </div>
      </div>

      {/* Info labels */}
      <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3 tracking-tight">
        Vehicle Page Not Found
      </h2>
      <p className="text-text-muted text-sm font-semibold max-w-md mb-8 leading-relaxed">
        The certified vehicle page or link you requested could not be located in our inventory. It may have been sold or relocated.
      </p>

      {/* Action triggers */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/"
          className="btn-ripple bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-lg text-xs font-extrabold tracking-wide shadow-glow flex items-center justify-center gap-1.5 hover:shadow-glow-lg"
        >
          <Home className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/inventory"
          className="btn-ripple border border-border hover:border-primary px-6 py-3 rounded-lg text-xs font-bold bg-surface/50 transition-colors flex items-center justify-center gap-1.5"
        >
          <span>Browse Inventory</span>
        </Link>
      </div>

    </div>
  );
}
