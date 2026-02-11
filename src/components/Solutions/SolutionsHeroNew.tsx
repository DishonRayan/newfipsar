
import React from 'react';


import solutionbg from '../../assets/SolutionsPage/secbg.png'
import topright from '../../assets/SolutionsPage/toprght.png'


const SolutionsHeroNew: React.FC = () => {
  return (
    <div className="relative w-full flex items-center bg-white overflow-hidden pt-24 lg:pt-32 pb-24">
      
      {/* 1. MAIN SECTION BACKGROUND IMAGE */}
      <img 
        src={solutionbg} 
        alt="Scientific Background"
        className="absolute inset-0 w-full h-full opacity-[0.7] object-cover pointer-events-none select-none z-0 "
      />

      {/* 2. TOP RIGHT DECORATIVE ARC IMAGE & LABELS */}
      <div className="absolute top-0 right-0 w-[45%] lg:w-[40%] h-auto pointer-events-none select-none z-10 overflow-visible">
        <img 
          src={topright} 
          alt="Top Right Blue Arc"
          className="w-full h-full object-contain transform translate-x-12 -translate-y-12"

        />

        {/* Floating Text Label 1: Fipsar DataSphere */}
        <div 
          className="absolute top-[15%] left-[5%] md:top-[45%] md:left-[10%] px-4 py-2 bg-white/60 backdrop-blur-md rounded-md shadow-lg border border-white/30 animate-float"
          style={{ transform: 'rotate(-2deg)' }}
        >
          <span className="text-[#1e293b] font-bold text-sm md:text-base whitespace-nowrap">
            Fipsar DataSphere
          </span>
        </div>

        {/* Floating Text Label 2: Fipsar AI Hub */}
        <div 
          className="absolute top-[40%] left-[25%] md:top-[70%] md:left-[35%] px-4 py-2 bg-white/60 backdrop-blur-md rounded-md shadow-lg border border-white/30 animate-float-delayed"
          style={{ transform: 'rotate(2deg)' }}
        >
          <span className="text-[#1e293b] font-bold text-sm md:text-base whitespace-nowrap">
            Fipsar AI Hub
          </span>
        </div>
      </div>

      {/* Main Content Layer */}
      <div className="relative z-20 container mx-auto px-8 md:px-16 lg:px-24">
        
        {/* Left-Aligned Text Content */}
        <div className="max-w-2xl">
          
          {/* Solutions Tag */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-8 flex items-center justify-center bg-[#006FF6] rounded-sm text-white font-bold text-xs">
               ✦
            </div>
            <span className="text-[#64748b] font-bold text-lg lg:text-xl tracking-[0.15em] uppercase">
              Solutions
            </span>
          </div>

          {/* Hero Heading - size 5xl as requested */}
          <h1 className="text-5xl lg:text-5xl font-black tracking-tight leading-[1.1] mb-10 text-[#111827]">
            <span className="text-[#006FF6]">Intelligent Platforms</span>
            <br />
            <span>for Life Sciences</span>
          </h1>

          {/* Description Subtext */}
          <p className="text-xl md:text-xl text-slate-500 font-medium leading-relaxed max-w-xl">
            Our platforms combine data, analytics, AI, and governance to 
            solve real-world life sciences challenges.
          </p>
          
        </div>

      </div>

    </div>
  );
};

export default SolutionsHeroNew;
