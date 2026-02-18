
import React, { useState, useEffect } from 'react';

/**
 * AboutSection component 
 * High-fidelity, compact version with a focus on precision spacing 
 * and partial decorative elements as requested.
 * Box shadow removed per user request.
 */
export const NewAboutHero: React.FC = () => {
 const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % SPECIALIZATIONS.length);
        setFade(true);
      }, 500); // Wait for fade out to finish
    }, 3500);

    return () => clearInterval(interval);
  }, []);
    
const SPECIALIZATIONS = [
  "data engineering,",
  "analytics,",
  "AI solutions."
];

  const decorativeCardUrl = "https://fipsarwebappv2.netlify.app/assets/elementcards-BGQesdSw.png";

  // Reusable component for the requested decorative element
  // Showing only a partial view by translating it further out and using overflow-hidden on parent
  const DecorativeElement = () => (
    <div className="absolute top-0 right-0 w-[220px] h-[220px] pointer-events-none transition-all duration-1000 group-hover:scale-110 z-0 select-none translate-x-[60%] -translate-y-[60%]">
      <img 
        src={decorativeCardUrl}
        alt=""
        aria-hidden="true"
        className="w-full h-full object-contain animate-[spin_40s_linear_infinite] transition-all duration-1000 opacity-100"
        style={{ transformOrigin: 'center center' }}
      />
    </div>
  );

  return (
    <>
    <section className="mt-23 max-w-7xl mx-auto bg-white  overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left Column: Brand Story Card */}
        <div className="lg:col-span-7 p-8 md:p-10 lg:p-14 relative overflow-hidden bg-slate-50/50">
          {/* Subtle Background Accent */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          
          <div className="relative z-10 flex flex-col space-y-7">
            {/* Badge */}
            <div className="flex items-center space-x-2 w-fit px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
              <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center">
                 <svg viewBox="0 0 24 24" fill="none" className="w-2.5 h-2.5 text-white" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                   <circle cx="12" cy="12" r="10" />
                   <path d="M12 16v-4" />
                   <path d="M12 8h.01" />
                 </svg>
              </div>
              <span className="text-slate-600 text-[0.65rem] font-extrabold uppercase tracking-[0.15em]">About Fipsar</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-[900] leading-[1.1] tracking-tight text-slate-950">
                Built for <span className="text-blue-600 relative inline-block">
                  Life Sciences.
                  <span className="absolute bottom-1 left-0 w-full h-1.5 bg-blue-100 -z-10 rounded-full" />
                </span>
              </h1>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-[900] leading-[1.1] tracking-tight text-slate-950">
                Designed for <span className="text-blue-600">Scale.</span>
              </h1>
            </div>

            {/* Body Text */}
            <div className="space-y-5 max-w-xl">
              {/* <p className="text-xl md:text-2xl font-bold text-slate-800 leading-snug">
                Fipsar is a life sciences-focused consulting firm specializing in data engineering, analytics, and AI.
              </p> */}
              <p className="text-base md:text-xl text-slate-500 leading-relaxed font-medium">
                We help organizations modernize platforms, automate governance and unlock trusted insights across clinical, commercial, and enterprise operations.

              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Value Propositions - Compact layout with divide-y */}
        <div className="lg:col-span-5 flex flex-col bg-white divide-y divide-slate-100">
          
          {/* Item 1 */}
          <div className="group relative overflow-hidden p-8 md:p-10 lg:p-12 flex flex-col justify-center min-h-[180px] hover:bg-slate-50/30 transition-colors">
            <DecorativeElement />
            <div className="relative z-10 space-y-2">
              <h2 className="text-5xl md:text-6xl font-[800] text-[#1D71F2] tracking-tighter">
                15+
              </h2>
              <p className="text-lg md:text-xl font-semibold text-slate-900 tracking-tight">
                Years of IT excellence
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="group relative overflow-hidden p-8 md:p-10 lg:p-12 flex flex-col justify-center min-h-[180px] hover:bg-slate-50/30 transition-colors">
            <DecorativeElement />
            <div className="relative z-10 space-y-4">
              <div className="text-[#1D71F2]">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </div>
              <p className="text-lg md:text-xl font-semibold text-slate-900 tracking-tight">
                Global delivery capabilities
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="group relative overflow-hidden p-8 md:p-10 lg:p-12 flex flex-col justify-center min-h-[180px] hover:bg-slate-50/30 transition-colors">
            <DecorativeElement />
            <div className="relative z-10 space-y-4">
              <div className="text-[#1D71F2]">
                <svg width="44" height="44" viewBox="0 0 48 48" fill="currentColor">
                   <path d="M8 32h8V16H8v16zm12 0h8V8h-8v24zm12 0h8V24h-8v8zM4 40h40v-4H4v4z"/>
                </svg>
              </div>
              <p className="text-lg md:text-xl font-semibold text-slate-900 tracking-tight">
                Compliance-first mindset
              </p>
            </div>
          </div>

        </div>

      </div>



    </section>

 <div className="w-full flex justify-center  px-4 bg-[#F5F5F5] p-6">
      <div className="text-center md:text-left max-w-5xl ">
        <h2 className="text-slate-600 text-lg md:text-2xl font-medium leading-relaxed tracking-tight">
          Fipsar is a life sciences-focused consulting firm specializing in{' '}
          <span 
            className={`inline-block text-blue-600 transition-all duration-500 ease-in-out ${
              fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
            }`}
          >
            {SPECIALIZATIONS[index]}
          </span>
        </h2>
      </div>
    </div>
    </>
  );
};
