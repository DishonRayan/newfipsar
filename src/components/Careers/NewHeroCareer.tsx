
import React, { useState, useEffect, useCallback, useRef } from 'react';
import elecar from '../../assets/Careersele.png'

/**
 * GeometricBackground provides the subtle architectural grid pattern.
 */
const GeometricBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.14]">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <pattern id="fipsar-grid-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="#64748b" strokeWidth="0.8">
              <rect width="80" height="80" x="0" y="0" />
              <path d="M 0 20 L 20 20 L 20 0" />
              <path d="M 60 80 L 60 60 L 80 60" />
              <path d="M 38 40 L 42 40 M 40 38 L 40 42" strokeWidth="1.2" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#fipsar-grid-pattern)" />
      </svg>
    </div>
  );
};

interface Benefit {
  id: number;
  title: string;
  icon: React.ReactNode;
}

export const NewHeroCareer: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef<number | null>(null);

  const carele = "https://picsum.photos/800/800?grayscale&blur=1&random=career";

  const benefits: Benefit[] = [
    {
      id: 0,
      title: "Life sciences-focused work",
      icon: (
        <svg className="w-5 h-5 md:w-7 md:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="7" cy="7" r="3" />
          <circle cx="17" cy="17" r="3" />
          <path d="M10 7h4a2 2 0 0 1 2 2v6" />
          <path d="M14 17h-4a2 2 0 0 1-2-2V9" />
        </svg>
      )
    },
    {
      id: 1,
      title: "Cutting-edge data and AI projects",
      icon: (
        <svg className="w-5 h-5 md:w-7 md:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Continuous learning and growth",
      icon: (
        <svg className="w-5 h-5 md:w-7 md:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Flexible work culture",
      icon: (
        <svg className="w-5 h-5 md:w-7 md:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      )
    },
    {
      id: 4,
      title: "Real-world impact",
      icon: (
        <svg className="w-5 h-5 md:w-7 md:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.72-8.72 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      )
    }
  ];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % benefits.length);
  }, [benefits.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + benefits.length) % benefits.length);
  }, [benefits.length]);

  // Auto-play logic
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = window.setInterval(() => {
        handleNext();
      }, 5000);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlaying, handleNext]);

  const manualControl = (newIndex: number) => {
    setActiveIndex(newIndex);
    setIsAutoPlaying(false);
    // Restart autoplay timer after manual interaction
    const timer = setTimeout(() => setIsAutoPlaying(true), 4000);
    return () => clearTimeout(timer);
  };

  return (
    <div className="relative w-full bg-white transition-colors duration-700 font-sans">
      {/* Background Layer */}
      <div className="absolute inset-0 select-none pointer-events-none overflow-hidden">
        <div 
          className="absolute inset-0 z-0 h-full w-full"
          style={{
            maskImage: 'radial-gradient(circle at 50% 50%, black 20%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 20%, transparent 100%)'
          }}
        >
          <GeometricBackground />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative w-full pt-10 lg:pt-16 min-h-[500px] flex items-center z-10">
        <div className="container mx-auto px-6 lg:px-16 relative max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="text-left flex flex-col items-start animate-in fade-in slide-in-from-left duration-1000">
              <div className="flex items-center gap-2 mb-4">
                <div className="text-[#0070f3]">
                  <svg width="20" height="20" className="lg:w-5 lg:h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C12 2 12.5 8.5 19 12C12.5 15.5 12 22 12 22C12 22 11.5 15.5 5 12C11.5 8.5 12 2 12 2Z" fill="currentColor"/>
                  </svg>
                </div>
                <span className="text-gray-800 font-bold text-sm md:text-base tracking-widest uppercase">Careers</span>
              </div>

              <h1 className="text-3xl md:text-5xl lg:text-5xl font-extrabold leading-[1.1] text-gray-900 tracking-tight mb-5 max-w-2xl">
                <span className="text-[#0070f3]">Build</span> the Future of Life <br className="hidden md:block" />
                Sciences <span className="text-[#0070f3]">with Us</span>
              </h1>

              <p className="text-gray-500 text-base md:text-lg lg:text-xl leading-relaxed max-w-xl font-medium mb-8">
                At Fipsar, you'll work on <span className="font-bold text-gray-900 underline decoration-[#0070f3]/20 decoration-2 underline-offset-2">Mission - Critical Platforms</span> that <br className="hidden lg:block" />
                empower scientific discovery and patient care globally.
              </p>

              <div className="flex flex-wrap gap-3">
                <button className="px-7 lg:px-9 py-3.5 bg-[#0070f3] text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/15 active:scale-95 text-sm md:text-base">
                  View Openings
                </button>
                <button className="px-7 lg:px-9 py-3.5 bg-white text-gray-900 font-bold rounded-xl border-2 border-gray-100 hover:border-[#0070f3]/20 transition-all active:scale-95 text-sm md:text-base">
                  Learn More
                </button>
              </div>
            </div>

            <div className="relative w-full flex justify-center lg:justify-end animate-in fade-in zoom-in duration-1000 delay-200 mt-8 lg:mt-0">
              <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
                <div className="absolute inset-0 bg-blue-50 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <div className="relative p-3  overflow-hidden">
                  <img 
                    src={elecar} 
                    alt="Fipsar Career Visual" 
                    className="w-full h-auto object-cover  animate-complex-motion "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Us Section */}
      <section 
        className="relative w-full py-16 lg:py-24 z-10 overflow-hidden"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 text-center md:text-left">
             <div className="flex flex-col gap-2">
               <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
                 Why <span className="text-[#0070f3] relative inline-block">Join Us<span className="absolute bottom-1 left-0 w-full h-2.5 bg-blue-100/40 -z-10 rounded-sm"></span></span>
               </h2>
               <div className="h-1.5 w-16 bg-[#0070f3] rounded-full mx-auto md:mx-0"></div>
             </div>
             {/* <p className="text-gray-400 max-w-xs text-sm md:text-base font-medium leading-relaxed">A culture defined by innovation, empathy, and technical excellence.</p> */}
          </div>

          <div className="flex flex-col items-center">
            {/* Precision Indicator Icons */}
            <div className="flex items-center justify-center gap-4 md:gap-8 mb-10 relative w-full">
              <button 
                onClick={handlePrev}
                className="group w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#0070f3] hover:border-[#0070f3] hover:shadow-xl hover:shadow-blue-500/5 transition-all bg-white active:scale-90 shrink-0"
              >
                <svg className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              </button>

              {/* Indicator Bar */}
              <div className="relative bg-gray-50/50 p-[var(--padding)] rounded-[2rem] border border-gray-100 shadow-inner overflow-hidden">
                <div 
                  className="absolute bg-white shadow-[0_10px_25px_rgba(0,112,243,0.12)] border border-blue-50/30 rounded-[1.5rem] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-0"
                  style={{
                    width: 'var(--btn-size)',
                    height: 'var(--btn-size)',
                    top: 'var(--padding)',
                    left: 'var(--padding)',
                    transform: `translateX(calc(${activeIndex} * (var(--btn-size) + var(--gap))))`
                  }}
                />
                
                <div className="relative flex items-center gap-[var(--gap)] z-10">
                  {benefits.map((benefit, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button 
                        key={benefit.id}
                        onClick={() => manualControl(idx)}
                        className={`
                          flex items-center justify-center rounded-xl transition-all duration-500
                          w-[var(--btn-size)] h-[var(--btn-size)]
                          ${isActive 
                            ? 'scale-100 text-[#0070f3]' 
                            : 'scale-90 opacity-30 grayscale text-gray-400 hover:opacity-100 hover:grayscale-0'
                          }
                        `}
                      >
                        {benefit.icon}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button 
                onClick={handleNext}
                className="group w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#0070f3] hover:border-[#0070f3] hover:shadow-xl hover:shadow-blue-500/5 transition-all bg-white active:scale-90 shrink-0"
              >
                <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>

            {/* Sliding Card Container - High visibility for adjacent cards */}
            <div className="w-full relative overflow-visible h-[140px] md:h-[160px]">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[180px] bg-[#0070f3]/5 blur-[80px] pointer-events-none rounded-full z-0"></div>

               <div 
                 className="flex transition-transform duration-700 ease-[cubic-bezier(0.2,1,0.2,1)]"
                 style={{ transform: `translateX(calc(50% - ${(activeIndex * 280) + 140}px))` }}
               >
                 {benefits.map((benefit, idx) => {
                    const isActive = idx === activeIndex;
                    const isAdjacent = Math.abs(idx - activeIndex) === 1;

                    return (
                      <div 
                        key={benefit.id}
                        className="flex-shrink-0 w-[280px] px-3 transition-all duration-700"
                        style={{
                           opacity: isActive ? 1 : (isAdjacent ? 0.7 : 0.08),
                           transform: isActive 
                             ? 'scale(1.05) translateY(-4px)' 
                             : (isAdjacent 
                               ? `scale(0.92) perspective(800px) rotateY(${idx < activeIndex ? "6deg" : "-6deg"})` 
                               : `scale(0.85) perspective(800px) rotateY(${idx < activeIndex ? "12deg" : "-12deg"})`),
                        }}
                      >
                        <div className={`
                          h-[100px] md:h-[120px] bg-white p-3 rounded-[2rem] flex items-center justify-center text-center border transition-all duration-500
                          ${isActive ? 'border-[#0070f3]/30 shadow-[0_25px_50px_rgba(0,112,243,0.12)]' : (isAdjacent ? 'border-gray-200' : 'border-transparent')}
                        `}>
                          <p className={`font-bold transition-all duration-500 leading-tight px-3 tracking-tight ${isActive ? 'text-base md:text-lg text-gray-900' : (isAdjacent ? 'text-sm text-gray-500' : 'text-xs text-gray-400')}`}>
                            {benefit.title}
                          </p>
                        </div>
                      </div>
                    );
                 })}
               </div>
            </div>

            {/* Pagination Dots */}
            <div className="mt-8 flex gap-2">
               {benefits.map((_, idx) => (
                 <button 
                   key={idx}
                   onClick={() => manualControl(idx)}
                   className={`h-1 rounded-full transition-all duration-500 ${idx === activeIndex ? 'w-8 bg-[#0070f3]' : 'w-3 bg-gray-200 hover:bg-gray-300'}`}
                   aria-label={`Go to slide ${idx + 1}`}
                 />
               ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        :root {
          --btn-size: 40px;
          --gap: 10px;
          --padding: 5px;
        }
        @media (min-width: 768px) {
          :root {
            --btn-size: 68px;
            --gap: 20px;
            --padding: 8px;
          }
        }

        /* 
           Sequential motion:
           0-20%: Zoom In
           20-40%: Zoom Out / Reset scale
           40-100%: Full Rotation 
        */
        @keyframes complex-motion {
          0% { transform: scale(1) rotate(0deg); }
          20% { transform: scale(1.15) rotate(0deg); }
          40% { transform: scale(1) rotate(0deg); }
          100% { transform: scale(1) rotate(360deg); }
        }
        
        .animate-complex-motion {
          animation: complex-motion 15s cubic-bezier(0.45, 0, 0.55, 1) infinite;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-in-from-left {
          from { transform: translateX(-40px); }
          to { transform: translateX(0); }
        }
        @keyframes zoom-in {
          from { transform: scale(0.97); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-in {
          animation-fill-mode: both;
        }
        .fade-in {
          animation-name: fade-in;
        }
        .slide-in-from-left {
          animation-name: slide-in-from-left;
        }
        .zoom-in {
          animation-name: zoom-in;
        }
        .duration-1000 {
          animation-duration: 1000ms;
        }
      `}</style>
    </div>
  );
};

export default NewHeroCareer;
