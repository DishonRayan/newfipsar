
import React, { useRef, useEffect } from 'react';
// import { NavItem } from '../types';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface StickyBottomNavProps {
  items: NavItem[];
  activeSection: string;
}

const StickyBottomNav: React.FC<StickyBottomNavProps> = ({ items, activeSection }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Automatically scroll the nav bar to keep the active item in view on mobile
  useEffect(() => {
    const activeEl = document.getElementById(`nav-${activeSection}`);
    if (activeEl && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollLeft = activeEl.offsetLeft - container.offsetWidth / 2 + activeEl.offsetWidth / 2;
      container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    }
  }, [activeSection]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div 
        ref={scrollContainerRef}
        className="pointer-events-auto bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-full px-2 py-2 flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full md:max-w-5xl transition-all duration-300 hover:bg-white"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => scrollToSection(item.id)}
              className={`
                flex flex-col md:flex-row items-center gap-1.5 px-4 py-2.5 rounded-full whitespace-nowrap transition-all duration-300
                ${isActive 
                  ? 'bg-blue-600 text-white shadow-lg scale-105' 
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }
              `}
            >
              <span className={`transition-transform duration-300 ${isActive ? 'scale-110' : ''}`}>
                {item.icon}
              </span>
              <span className={`text-[10px] md:text-sm font-semibold transition-opacity duration-300 ${isActive ? 'opacity-100' : 'hidden md:block opacity-70'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default StickyBottomNav;
