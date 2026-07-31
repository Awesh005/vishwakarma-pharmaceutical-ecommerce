import { useState, useEffect, ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export const PageTransition = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [showContent, setShowContent] = useState(true);

  useEffect(() => {
    // Random delay between 400ms and 900ms
    const delay = Math.floor(Math.random() * 500) + 400;
    
    setLoading(true);
    setShowContent(false);

    const timer = setTimeout(() => {
      setLoading(false);
      setShowContent(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center min-h-[60vh] gap-4">
        {/* Spinning loader */}
        <div className="relative">
          <div className="w-12 h-12 rounded-2xl bg-[var(--brand)]/10 flex items-center justify-center">
            <Leaf size={22} className="text-[var(--brand)] animate-spin-slow" />
          </div>
        </div>
        {/* Shimmer bar */}
        <div className="w-32 h-1 rounded-full bg-[var(--line)] overflow-hidden">
          <div className="h-full rounded-full bg-[var(--brand)]/60 animate-loading-bar" />
        </div>
        <p className="text-xs font-semibold text-[var(--text-muted)] tracking-wider uppercase animate-pulse">Loading</p>
      </div>
    );
  }

  return (
    <div className={showContent ? 'animate-page-in' : 'opacity-0'}>
      {children}
    </div>
  );
};
