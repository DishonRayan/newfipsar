
import React, { useState, useEffect } from 'react';
import { LayoutGrid } from 'lucide-react';

/**
 * IndustrySection Component
 * 
 * DESIGN SPECIFICATIONS:
 * - Brand Color: #006FF6
 * - Left Side: Exactly matches the provided image headline and description.
 * - Right Side: Visual slider with 5 slides.
 * - Decorative Elements: Symmetrical dot patterns anchored to Top-Right and Bottom-Left of the image container.
 * - Responsiveness: Content first, then image on mobile.
 */
const NewIndustryHero: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  
  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1532187875605-1ef6c237a1e0?auto=format&fit=crop&q=80&w=1200",
      title: "Research & Development",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=1200",
      title: "Clinical Intelligence",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1530210124550-912dc1381cb8?auto=format&fit=crop&q=80&w=1200",
      title: "Genomics & Precision",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200",
      title: "Pharma Manufacturing",
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=1200",
      title: "Regulatory Compliance",
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Dot Pattern Helper Component - A 6x6 grid of small dots
  // Styled with #006FF6 and subtle opacity to match the premium tech aesthetic.
  const DotPattern = ({ className }: { className?: string }) => (
    <div className={`grid grid-cols-6 gap-3 ${className}`}>
      {[...Array(36)].map((_, i) => (
        <div 
          key={i} 
          className="w-1.5 h-1.5 rounded-full" 
          style={{ backgroundColor: '#006FF6', opacity: 0.35 }} 
        />
      ))}
    </div>
  );

  return (
    <section className=" mt-24 bg-white py-16 md:py-24 lg:py-16 relative overflow-hidden lg:overflow-visible">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items relative z-10">
          
          {/* Left Column: Content (Top on Mobile) */}
          <div className="space-y-8 md:space-y-10 animate-fadeIn order-1">
            {/* Industry Label matching image icon and style */}
            <div className="flex items-center gap-3">
              <div style={{ color: '#006FF6' }}>
                <LayoutGrid size={28} strokeWidth={2.5} />
              </div>
              <span className="text-gray-700 font-medium text-xl tracking-tight">
                Industries
              </span>
            </div>

            {/* Main Headline - Built for the Life Sciences Ecosystem */}
            <div className="space-y-8">
              <h2 className="text-5xl md:text-5xl lg:text-5xl font-extrabold text-gray-900 leading-[1.05] tracking-tight">
                Built for the <span style={{ color: '#006FF6' }}>Life </span><br />
                <span style={{ color: '#006FF6' }}> Sciences </span> 
                 Ecosystem
              </h2>
              
              {/* Description exactly as per image */}
              <p className="text-gray-500 text-xl md:text-2xl leading-relaxed max-w-xl font-normal">
                We partner with organizations across the life sciences value chain to solve complex, regulated data challenges.
              </p>
            </div>
          </div>

          {/* Right Column: Visual Container (Bottom on Mobile) */}
          <div className="relative order-2 mt-16 lg:mt-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-xl">
              
              {/* 
                SYMMETRICAL DOT PATTERNS:
                The top-right and bottom-left elements are anchored with precise identical offsets.
              */}
              <DotPattern className="absolute -top-12 -right-12 z-0 hidden sm:grid" />
              <DotPattern className="absolute -bottom-0 -left-12 z-0 hidden sm:grid" />
              
              {/* Fallback for smaller mobile screens to avoid clipping */}
              <DotPattern className="absolute -top-6 -right-6 z-0 sm:hidden" />
              <DotPattern className="absolute -bottom-6 -left-6 z-0 sm:hidden" />

              {/* Main Visual Box */}
              <div className="relative z-10 p-2.5 bg-white rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] border border-gray-100">
                <div className="relative overflow-hidden rounded-[2rem] aspect-[4/3] bg-gray-50">
                  {/* Subtle Gradient Overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent pointer-events-none z-10" />
                  
                  {slides.map((slide, index) => (
                    <div
                      key={slide.id}
                      className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.2,0,0,1)] ${
                        index === activeSlide 
                          ? 'opacity-100 scale-100 translate-x-0' 
                          : 'opacity-0 scale-110 translate-x-full'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      {/* Floating Indicator Label */}
                      <div className="absolute bottom-8 left-8 z-20 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-full shadow-xl border border-white/50">
                         <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-gray-900">
                           {slide.title}
                         </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pagination Controls - Sized for premium feel */}
              <div className="flex justify-center gap-5 mt-12 relative z-10">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveSlide(index)}
                    className="group relative flex items-center justify-center py-2"
                    aria-label={`Go to slide ${index + 1}`}
                  >
                    <div 
                      className={`h-2 rounded-full transition-all duration-700 ease-in-out ${
                        index === activeSlide 
                          ? 'w-12 bg-[#006FF6]' 
                          : 'w-4 bg-[#006FF6]/20 group-hover:bg-[#006FF6]/40'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Atmospheric Background Glow */}
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full blur-[160px] opacity-[0.08] -z-10"
                style={{ backgroundColor: '#006FF6' }}
              />
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
};

export default NewIndustryHero;
