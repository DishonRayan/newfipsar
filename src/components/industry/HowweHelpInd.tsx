
import React from 'react';
import { 
  Clock, 
  ShieldCheck, 
  Database, 
  BarChart3, 
  Cpu, 
  Globe,
  CheckCircle2
} from 'lucide-react';

/**
 * HowWeHelp Component
 * Focused strictly on the user's content:
 * - Reduce trial delays
 * - Improve compliance readiness
 * - Eliminate data silos
 * - Increase reporting accuracy
 * - Introduce AI safely
 * - Scale globally
 * 
 * Palette: #006FF6
 */

const POINTS = [
  { text: 'Reduce trial delays', icon: Clock },
  { text: 'Improve compliance readiness', icon: ShieldCheck },
  { text: 'Eliminate data silos', icon: Database },
  { text: 'Increase reporting accuracy', icon: BarChart3 },
  { text: 'Introduce AI safely', icon: Cpu },
  { text: 'Scale globally', icon: Globe },
];

const DECORATIVE_ELEMENT_URL = "https://framerusercontent.com/images/lGOHo1ZctMqX9IGNvcjc11gwd2c.png?scale-down-to=512&width=1040&height=1040";

export const HowweHelpInd: React.FC = () => {
  return (
    <section className="py-12 px-6 max-w-6xl mx-auto">
                <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
           How We Help
          </h2>
          <div className="w-16 h-1 bg-[#006FF6] mx-auto mt-4 rounded-full shadow-[0_4px_12px_rgba(0,111,246,0.3)]" />
        </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {POINTS.map((item, index) => (
          <div 
            key={index} 
            className="relative flex flex-col items-start p-6 rounded-[1.5rem] border border-gray-100 hover:border-[#006FF6] transition-all duration-500 bg-white shadow-sm hover:shadow-lg group overflow-hidden"
          >
            {/* 
              Background Decorative Element 
              Using the specific positioning and animation provided by the user.
              Tucked into the corner with 60% translation.
            */}
            <div className="absolute bottom-0 right-[0px] w-[200px] h-[200px] pointer-events-none transition-all duration-1000 group-hover:scale-110 z-0 select-none translate-x-[60%] translate-y-[60%]">
              <img 
                src={DECORATIVE_ELEMENT_URL} 
                alt="" 
                aria-hidden="true" 
                className="w-full h-full object-contain animate-[spin_30s_linear_infinite] transition-all duration-1000"
                style={{ transformOrigin: 'center center' }}
              />
            </div>

            {/* Compact Icon Container */}
            <div className="z-10 mb-4 p-3 rounded-xl bg-[#006FF6]/5 text-[#006FF6] group-hover:bg-[#006FF6] group-hover:text-white transition-all duration-300">
              <item.icon size={24} strokeWidth={1.5} />
            </div>
            
            {/* Title with Checkmark */}
            <div className="z-10 flex items-start gap-2">
              {/* <CheckCircle2 size={16} className="text-[#006FF6] shrink-0 mt-1" /> */}
              <h3 className="capitalize  text-lg font-bold text-gray-900 leading-tight">
                {item.text}
              </h3>
            </div>
            
            {/* Compact Accent Line - Removed mt-auto to eliminate extra space */}
            <div className="z-10 mt-4">
              <div className="w-10 h-1 bg-[#006FF6] rounded-full opacity-10 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
