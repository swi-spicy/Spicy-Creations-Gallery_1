import { Flame } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      {/* Background effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#dc1c1c]/5 rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#dc1c1c]/30 bg-[#dc1c1c]/10 mb-6">
          <Flame className="w-3.5 h-3.5 text-[#dc1c1c]" />
          <span className="text-[#dc1c1c] text-xs font-bold tracking-widest uppercase">Digital Museum</span>
          <Flame className="w-3.5 h-3.5 text-[#dc1c1c]" />
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-7xl font-black text-white tracking-tight mb-2 text-glow-red">
          SPICY
        </h1>
        <h1 className="text-5xl sm:text-7xl font-black text-[#dc1c1c] tracking-tight mb-4 text-glow-red">
          CREATIONS
        </h1>
        <p className="text-3xl sm:text-4xl font-arabic font-black text-white/80 mb-6">
          إبداعات سبايسي
        </p>

        {/* Tagline */}
        <p className="text-[hsl(var(--muted-foreground))] text-base sm:text-lg max-w-lg mx-auto">
          A curated digital archive celebrating the creative genius of bold designers.
        </p>
        <p className="text-[hsl(var(--muted-foreground))] text-sm sm:text-base font-arabic max-w-lg mx-auto mt-1">
          متحف رقمي يحتفي بالإبداع البصري للمصممين الجريئين
        </p>

        {/* Decorative line */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#dc1c1c]" />
          <div className="w-2 h-2 rounded-full bg-[#dc1c1c]" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#dc1c1c]" />
        </div>
      </div>
    </div>
  );
}
