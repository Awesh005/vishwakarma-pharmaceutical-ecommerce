import { Leaf } from 'lucide-react';

export const SplashScreen = () => (
  <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#1a4433] via-[#1f6b52] to-[#154c3b]">
    {/* Animated background circles */}
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-white/5 animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-white/5 animate-pulse-slow delay-500" />
    </div>

    {/* Logo */}
    <div className="relative z-10 flex flex-col items-center gap-6">
      <div className="relative">
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-white/15 backdrop-blur-md flex items-center justify-center shadow-2xl border border-white/20 animate-bounce-gentle">
          <Leaf size={36} className="text-white" />
        </div>
        {/* Pulsing ring */}
        <div className="absolute inset-0 rounded-3xl border-2 border-white/20 animate-ping-slow" />
      </div>

      <div className="text-center">
        <h1 className="display-font text-2xl md:text-3xl font-bold text-white tracking-tight">
          Vishwakarma Pharma
        </h1>
        <p className="mt-1 text-xs md:text-sm text-white/60 font-semibold uppercase tracking-[0.3em]">
          Electro Homoeopathic Care
        </p>
      </div>

      {/* Loading bar */}
      <div className="w-48 h-1 rounded-full bg-white/15 overflow-hidden mt-2">
        <div className="h-full rounded-full bg-white/80 animate-loading-bar" />
      </div>
    </div>
  </div>
);
