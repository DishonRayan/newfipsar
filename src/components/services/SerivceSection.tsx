
import React, { useState, useEffect } from 'react';
import { AllServicesTab } from './AllServicesTab';

/**
 * CommonHeader Component
 * 
 * Features a dynamic "shuffling deck" card stack on the right side.
 * When the slide changes, the top card physically transitions to the back 
 * of the stack, creating a deep 3D sense of rotation.
 * 
 * Updated:
 * - Decreased overall container width to 1000px for a more compact, centered look.
 * - Adjusted horizontal padding for tighter layout.
 * - Refined responsive behavior for the narrower layout.
 */
export const SerivceSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const slides = [
    {
      id: 1,
      type: 'industry',
      header: 'Fipsar delivers',
      subhead: 'Compliance-ready data, analytics, and AI services purpose-built for',
      pills: ['biopharma', 'specialty pharma', 'healthcare organizations']
    },
    {
      id: 2,
      type: 'text',
      header: 'Fipsar delivers',
      content: 'Our services help regulated teams modernize platforms, improve decision-making, and scale innovation—without compromising data integrity or regulatory standards.'
    },
    {
      id: 3,
      type: 'text',
      header: 'Fipsar delivers',
      content: 'From strategy to execution and operations, we support the entire data and analytics lifecycle.'
    }
  ];

  useEffect(() => {
    setIsLoaded(true);
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  /**
   * Calculates the position/style of a card based on its index relative to currentSlide
   */
  const getCardStyle = (index: number) => {
    // Determine the position in the stack (0 = front, 1 = middle, 2 = back)
    const position = (index - currentSlide + slides.length) % slides.length;
    
    if (position === 0) {
      // FRONT CARD
      return {
        zIndex: 30,
        transform: 'translateX(0) translateY(0) scale(1)',
        opacity: 1,
        background: 'linear-gradient(135deg, #4DA6FF 0%, #0066FF 100%)',
        boxShadow: '0 30px 60px -15px rgba(0,102,255,0.5)',
        pointerEvents: 'auto' as const
      };
    } else if (position === 1) {
      // MIDDLE CARD
      return {
        zIndex: 20,
        transform: 'translateX(20px) translateY(8px) scale(0.98)',
        opacity: 0.9,
        background: '#C5E1FF',
        boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)',
        pointerEvents: 'none' as const
      };
    } else {
      // BACK CARD
      return {
        zIndex: 10,
        transform: 'translateX(40px) translateY(16px) scale(0.96)',
        opacity: 0.6,
        background: '#E1F0FF',
        boxShadow: '0 5px 15px -10px rgba(0,0,0,0.05)',
        pointerEvents: 'none' as const
      };
    }
  };

  return (
    <>
    <section className="w-full bg-white px-6 md:px-8 py-10 md:py-16 overflow-hidden mt-12">
      <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row items-center justify-between gap-10 lg:gap-12">
        
        {/* Left Side: Services Heading */}
        <div className="flex-1 flex flex-col items-start text-left">
          <div className={`flex items-center gap-2 mb-6 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            <div className="w-6 h-6 flex items-center justify-center bg-[#006FF6] rounded-full text-white shadow-lg shadow-blue-500/30">
               <i className="fa-solid fa-bahai text-[10px]"></i>
            </div>
            <span className="text-gray-600 font-semibold tracking-wide text-xs uppercase">Services</span>
          </div>

          <h1 className={`text-3xl md:text-4xl lg:text-[42px] font-black text-slate-900 leading-tight md:leading-[1.1] mb-8 max-w-[480px] transition-all duration-1000 delay-100 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            Intelligent <span className="text-[#006FF6]">Data</span>, <br />
            <span className="text-[#006FF6]">Analytics</span>  <span className="text-[#006FF6]">AI Services</span><br />
            for Life Sciences
          </h1>

          <div className={`flex flex-wrap items-center gap-x-4 gap-y-3 text-gray-500 font-medium text-[13px] transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {['Discover', 'Design', 'Build', 'Optimize', 'Support', 'Scale'].map((item, idx) => (
              <span key={idx} className="flex items-center gap-2">
                <span className="text-[5px] text-gray-400">•</span>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right Side: Animated Deck Shuffling Stack */}
        <div className="relative w-full max-w-[280px] lg:max-w-[310px] aspect-[1/1.15] md:aspect-[1/1.05]">
          
          {slides.map((slide, index) => {
            const style = getCardStyle(index);
            const isActive = (index === currentSlide);
            
            return (
              <div 
                key={slide.id}
                className="absolute inset-0 rounded-3xl p-6 md:p-8 transition-all duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] overflow-hidden border border-white/20"
                style={style}
              >
                {/* Visual Ornaments for the Active Card */}
                {isActive && (
                  <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/15 rounded-full blur-[60px] pointer-events-none animate-pulse"></div>
                )}

                {/* Content - Only fully visible/active layout on the front card */}
                <div className={`h-full transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                  <p className="text-white text-[10px] md:text-xs font-semibold opacity-90 mb-4 tracking-wider uppercase">
                    {slide.header}
                  </p>
                  
                  {slide.type === 'industry' ? (
                    <div className="flex flex-col gap-3">
                      <h2 className="text-white text-base md:text-lg font-normal leading-snug opacity-95">
                        {slide.subhead}
                      </h2>
                      
                      <div className="flex flex-col gap-2 items-start mt-1">
                        {slide.pills?.map((pill, pIdx) => (
                          <div key={pIdx} className="flex items-center gap-3 w-full">
                            <div className="px-5 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-white font-medium text-[11px] md:text-xs border border-white/10 shadow-sm whitespace-nowrap">
                              {pill}
                            </div>
                            {pIdx === 1 && <span className="text-lg font-light text-white opacity-80">&</span>}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col justify-start h-full pb-6">
                      <h4 className="text-white text-base font-light leading-relaxed opacity-95">
                        {slide.content}
                      </h4>
                    </div>
                  )}

                  {/* Internal Progress Indicator (inside the card) */}
                  {isActive && (
                    <div className="absolute bottom-6 left-6 right-6 h-[2px] bg-white/10 rounded-full overflow-hidden">
                      <div className="absolute inset-0 bg-white origin-left animate-progress-fill"></div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <style>{`
        @keyframes progress-fill {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .animate-progress-fill { animation: progress-fill 7s linear forwards; }
      `}</style>
    </section>
    <AllServicesTab/>
    </>
    
  );
};
