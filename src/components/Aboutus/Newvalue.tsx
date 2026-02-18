
import React from 'react';
import { Shield, Smile, Users, Lock, Crown, Plus } from 'lucide-react';

/**
 * Recreates the specific star graphic from the reference image
 * Compact version with reduced size and padding
 */
const MainStarIllustration = () => (
  <div className="relative w-full max-w-[340px] aspect-[16/10] flex items-center justify-center select-none">
    {/* The "Tail" swoosh at the bottom left */}
    <svg className="absolute bottom-[-5%] left-[5%] w-[38%] h-auto opacity-80" viewBox="0 0 100 60">
      <path 
        d="M10 55 C 30 50, 40 10, 80 5" 
        stroke="#2563eb" 
        strokeWidth="12" 
        fill="none" 
        strokeLinecap="round"
        className="drop-shadow-sm"
      />
    </svg>

    {/* Small Left Star */}
    <svg className="absolute left-[8%] top-[25%] w-12 h-12 drop-shadow-lg" viewBox="0 0 100 100">
      <path fill="#2563eb" d="M50 0 L61 38 L100 50 L61 62 L50 100 L39 62 L0 50 L39 38 Z" />
    </svg>

    {/* Big Central Star */}
    <div className="relative w-48 h-48 animate-float">
      <div className="absolute inset-0 bg-blue-400/20 blur-[30px] rounded-full scale-110"></div>
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl relative z-10">
        <defs>
          <linearGradient id="starInner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#dbeafe', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#93c5fd', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <path 
          d="M100 10 L126 75 L190 85 L145 130 L155 190 L100 165 L45 190 L55 130 L10 85 L74 75 Z" 
          fill="url(#starInner)" 
          stroke="#3b82f6" 
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <path 
          d="M100 35 L115 80 L160 85 L125 115 L135 160 L100 145 L65 160 L75 115 L40 85 L85 80 Z" 
          fill="#3b82f6" 
          fillOpacity="0.1"
        />
      </svg>
    </div>

    {/* Small Right Star */}
    <svg className="absolute right-[8%] bottom-[8%] w-16 h-16 drop-shadow-lg" viewBox="0 0 100 100">
      <path fill="#2563eb" d="M50 0 L61 38 L100 50 L61 62 L50 100 L39 62 L0 50 L39 38 Z" />
    </svg>
  </div>
);

/**
 * Small blue star used in card corners
 */
const DecorativeCardStar = () => (
  <svg className="w-6 h-6" viewBox="0 0 100 100">
    <path fill="#93c5fd" d="M50 0 L61 38 L100 50 L61 62 L50 100 L39 62 L0 50 L39 38 Z" />
  </svg>
);

interface ValueCardProps {
  title: string;
  icon: React.ReactNode;
  delay?: string;
}

const ValueCard: React.FC<ValueCardProps> = ({ title, icon, delay }) => {
  return (
    <div 
      className="stagger-up group relative h-[120px] w-full"
      style={{ animationDelay: delay }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
      
      <div className="relative h-full w-full bg-white rounded-[1.25rem] border border-slate-100 p-4 flex flex-col justify-between shadow-[0_4px_15px_-3px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_-8px_rgba(37,99,235,0.1)] group-hover:-translate-y-1 group-hover:border-blue-200 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer overflow-hidden">
        
        <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-300 z-10 leading-tight">
          {title}
        </h3>

        <div className="relative flex items-center justify-center w-9 h-9 z-10 group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-slate-50 border border-slate-100 rounded-lg rotate-3 group-hover:rotate-[12deg] group-hover:bg-blue-600 group-hover:border-blue-400 transition-all duration-500"></div>
          
          <div className="text-blue-600 relative z-10 transition-colors duration-500 group-hover:text-white">
            {React.cloneElement(icon as React.ReactElement<any>, { size: 18, strokeWidth: 1.5 })}
          </div>
        </div>

        <div className="absolute bottom-2 right-2 group-hover:rotate-45 group-hover:scale-110 transition-all duration-700 opacity-30 group-hover:opacity-100">
          <DecorativeCardStar />
        </div>

        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-400/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      </div>
    </div>
  );
};

export const Newvalue: React.FC = () => {
  const values = [
    { title: 'Trust', icon: <Shield /> },
    { title: 'Care', icon: <Smile /> },
    { title: 'Partnership', icon: <Users /> },
    { title: 'Innovation', icon: <Lock /> },
    { title: 'Dedication', icon: <Crown /> },
  ];

  return (
    <div className="py-12 px-6 bg-[#fcfcfc] relative overflow-hidden flex items-center justify-center">
      {/* Subtle Background visuals */}
      <div className="absolute top-[10%] right-[-5%] w-[400px] h-[400px] bg-blue-50/30 rounded-full blur-[80px] -z-10"></div>
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
          
          {/* Left Side Header */}
          <div className="w-full lg:w-[38%] flex flex-col items-center lg:items-start shrink-0">
            <h2 className="text-5xl lg:text-6xl font-[900] text-slate-900 mb-6 tracking-tighter leading-none text-center lg:text-left stagger-up">
              Our <span className="text-blue-600">Values</span>
            </h2>
            
            <div className="w-full flex justify-center lg:justify-start lg:-ml-8 stagger-up" style={{ animationDelay: '0.1s' }}>
              <MainStarIllustration />
            </div>
          </div>

          {/* Right Side Cards Grid */}
          <div className="w-full lg:w-[62%] flex flex-col gap-4 lg:gap-5">
            
            {/* Top Row Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4">
              <div className="sm:translate-y-1">
                <ValueCard {...values[0]} delay="0.2s" />
              </div>
              <div className="sm:mt-4">
                <ValueCard {...values[1]} delay="0.3s" />
              </div>
              <div className="sm:translate-y-2">
                <ValueCard {...values[2]} delay="0.4s" />
              </div>
            </div>

            {/* Bottom Row Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 max-w-[85%] mx-auto sm:mx-0 sm:ml-[8%] relative">
              <div className="hidden sm:block absolute -left-10 top-1/2 -translate-y-1/2 text-blue-100/30">
                <Plus size={24} strokeWidth={1} />
              </div>
              
              <div>
                <ValueCard {...values[3]} delay="0.5s" />
              </div>
              <div className="sm:mt-2">
                <ValueCard {...values[4]} delay="0.6s" />
              </div>

              <div className="hidden sm:block absolute -right-10 top-1/2 -translate-y-1/2 text-blue-100/30">
                <Plus size={24} strokeWidth={1} />
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </div>
  );
};

export default Newvalue;
