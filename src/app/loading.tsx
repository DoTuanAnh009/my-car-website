export default function GlobalLoading() {
  return (
    <div className="fixed inset-0 z-50 bg-[#0B0E14] flex flex-col items-center justify-center gap-4">
      {/* Outer Spinning Rim */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-primary/10 rounded-full" />
        <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin shadow-glow" />
      </div>
      
      {/* Loading Label */}
      <div className="space-y-1 text-center">
        <p className="text-sm font-extrabold text-white tracking-widest uppercase animate-pulse">
          Loading Experience
        </p>
        <p className="text-[10px] font-extrabold text-primary uppercase tracking-widest animate-pulse delay-75">
          Carhub Premium
        </p>
      </div>
    </div>
  );
}
