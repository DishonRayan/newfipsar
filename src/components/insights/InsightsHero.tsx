
import React from 'react';

/**
 * Floating Card Component
 * Minimalist recreation of the speech-bubble labels from the reference image.
 */
interface FloatingCardProps {
  label: string;
  delay?: string;
}

const FloatingCard: React.FC<FloatingCardProps> = ({ label, delay = "0s" }) => {
  return (
    <div 
      className="relative mb-3 z-50 animate-float"
      style={{ animationDelay: delay }}
    >
      <div className="inline-block">
        {/* The main card body */}
        <div className="bg-white px-4 py-1.5 rounded-[8px] shadow-[0_4px_15px_rgba(0,0,0,0.03)] border border-gray-100/50 flex items-center gap-2">
          {/* Blue Dot */}
          <div className="w-1.5 h-1.5 rounded-full bg-[#1d61f2]" />
          
          {/* Text */}
          <span className="text-[#334155] font-semibold text-[12px] tracking-tight">{label}</span>
          
          {/* Speech Bubble Tail */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white border-r border-b border-gray-100/50 rotate-45" />
        </div>
      </div>
    </div>
  );
};

/**
 * Step Building Component
 * Gradient pillars that fade into the white background with brand-aligned colors.
 */
interface StepBuildingProps {
  height: string;
  width: string;
}

const StepBuilding: React.FC<StepBuildingProps> = ({ height, width }) => {
  return (
    <div 
      className="relative rounded-t-[4px] bg-gradient-to-b from-[#e0e7ff] via-[#f8fafc] to-white border-t border-x border-blue-100/40 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.6)]" 
      style={{ height, width }}
    >
      {/* Subtle top reflection overlay */}
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/40 to-transparent" />
      
      {/* Decorative vertical lines for architectural feel */}
      <div className="absolute inset-y-0 left-1/4 w-px bg-blue-200/10" />
      <div className="absolute inset-y-0 right-1/4 w-px bg-blue-200/10" />
    </div>
  );
};

const BuildingGraphic: React.FC = () => {
  return (
    <div className="flex items-end gap-3 lg:gap-5 overflow-visible">
      {/* Step 1: Smallest */}
      <div className="flex flex-col items-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <FloatingCard label="Blogs" delay="0.5s" />
        <StepBuilding height="90px" width="70px" />
      </div>
      {/* Step 2: Medium */}
      <div className="flex flex-col items-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <FloatingCard label="Events" delay="0.7s" />
        <StepBuilding height="180px" width="90px" />
      </div>
      {/* Step 3: Tallest */}
      <div className="flex flex-col items-center animate-slide-up" style={{ animationDelay: '0.5s' }}>
        <div className="h-[42px]" /> 
        <StepBuilding height="270px" width="110px" />
      </div>
    </div>
  );
};

const InsightsHero: React.FC = () => {
  return (
    <section className="relative w-full min-h-[400px] flex items-center bg-white overflow-hidden py-8 px-6 lg:px-16">
      
      {/* Background Subtle Decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.1]" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-0">
          
          {/* Left Side: Recreated exactly from reference */}
          <div className="w-full lg:w-[50%] animate-in fade-in slide-in-from-left duration-500">
            {/* Insights Row */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-5 h-5 rounded-full bg-[#1d61f2] flex items-center justify-center p-[3px] shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-white" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-[13px] font-medium text-slate-600">Insights</span>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold leading-[1.15] tracking-tight text-slate-900">
              <span className="block mb-1">Thought Leadership for</span>
              <span className="block text-[#1d61f2]">Regulated Industries</span>
            </h1>
          </div>

          {/* Right Side: Animated Graphic */}
          <div className="w-full lg:w-1/2 flex items-end justify-center lg:justify-end min-h-[350px]">
            <BuildingGraphic />
          </div>
        </div>
      </div>

      {/* Custom Keyframe Animations */}
      <style>{`
        .animate-in {
          animation-fill-mode: both;
        }
        .fade-in {
          animation-name: fade-in;
        }
        .slide-in-from-left {
          animation-name: slide-in-from-left;
        }
        .animate-slide-up {
          animation: slide-up 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-in-from-left {
          from { transform: translateX(-15px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slide-up {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
};

export default InsightsHero;
