
import React from 'react';
import { RotateCcw, ThumbsUp, Shield, MousePointer2, ChevronRight, TrendingDown } from 'lucide-react';
import elemtnbg from '../../assets/Element1.png'

interface CardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  footerLink?: string;
  className?: string;
  isSplit?: boolean;
}

const ResultCard: React.FC<CardProps> = ({ title, description, icon, children, footerLink, className = "", isSplit = false }) => {
  return (
    <div className={`bg-white rounded-[10px] p-8 shadow-sm flex flex-col relative overflow-hidden h-full border border-white/50 ${className}`}>
      {/* Premium Decorative corners */}
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#E5E7EB] rounded-tr-[10px]" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#E5E7EB] rounded-bl-[10px]" />

      {isSplit ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
          {/* Left Side: Content */}
          <div className="flex flex-col h-full z-10">
            <div className="mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#F3F4F6] flex items-center justify-center text-[#000000]">
                {icon}
              </div>
            </div>
            <h3 className="text-[#006FF6] text-2xl font-bold mb-3">{title}</h3>
            <p className="text-[ #424242] text-md leading-relaxed mb-6 flex-grow">
              {description}
            </p>
            {footerLink && (
              <a
                href="#"
                className="text-[#006FF6] text-[10px] font-bold tracking-widest flex items-center gap-1 hover:underline transition-all uppercase mt-auto"
              >
                {footerLink} <ChevronRight size={12} strokeWidth={3} />
              </a>
            )}
          </div>
          {/* Right Side: Visual Metric */}
          <div className="flex items-center justify-center h-full z-10">
            {children}
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-full relative z-10">
          <div className="mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#F3F4F6] flex items-center justify-center text-[#000000]">
              {icon}
            </div>
          </div>

          <h3 className="text-[#006FF6] text-xl font-bold mb-3">{title}</h3>
          <p className="text-[ #424242] text-md leading-relaxed mb-2 flex-grow">
            {description}
          </p>

          {children && <div className="mb-4">{children}</div>}
{/* 
          {footerLink && (
            <a
              href="#"
              className="text-[#006FF6] text-[10px] font-bold tracking-widest flex items-center gap-1 hover:underline transition-all uppercase mt-auto"
            >
              {footerLink} <ChevronRight size={12} strokeWidth={3} />
            </a>
          )} */}
        </div>
      )}
    </div>
  );
};

const ARResult: React.FC = () => {
  return (
    <section className="bg-[#F5F5F5] py-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
      
      <div 
        className="absolute top-[2px] right-[10px]  w-[75%] z-0 pointer-events-none overflow-hidden"
        // style={{ backgroundColor: '#E8F1FF' }}
      >
        <img 
          src={elemtnbg}
          className="w-full h-full object-cover"
          style={{ 
            clipPath: 'polygon(100% 0, 100% 100%, 0 100%, 25% 0)'
          }}
          alt=""
        />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#006FF6] text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3">
            The Results You Can Expect
          </h2>
          {/* <div className="w-16 h-1 bg-[#D1D5DB] mx-auto rounded-[10px]"></div> */}
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          
          {/* Card 1: Reduce IT Downtime (Large Split Card) */}
          <ResultCard
            className="md:col-span-4"
            isSplit={true}
            title="Reduce IT Downtime"
            description="Reduce IT downtime by up to  60% with proactive monitoring and end-to-end managed services."
            footerLink="Explore Solutions"
            icon={<RotateCcw size={28} strokeWidth={2} />}
          >
            <div className="bg-[#F9FAFB] rounded-[10px] p-8 flex flex-col items-center justify-center border border-[#F3F4F6] w-full shadow-inner max-w-xs">
              <div className="text-[#006FF6] text-6xl font-black mb-1">60%</div>
              <div className="text-[#006FF6] text-[8px] font-bold tracking-[0.2em] uppercase mb-6">
                Reduction Achieved
              </div>
              <div className="flex items-end gap-1.5 h-12">
                {[4, 6, 3, 5, 8, 5, 7, 4, 6, 9, 5, 3, 5].map((h, i) => (
                  <div 
                    key={i} 
                    className="w-1.5 bg-[#006FF6] rounded-[10px]" 
                    style={{ height: `${h * 4}px`, opacity: 0.2 + (i * 0.06) }}
                  />
                ))}
              </div>
            </div>
          </ResultCard>

          {/* Card 2: Lower IT Spend */}
          <ResultCard
            className="md:col-span-2"
            title="Lower IT Spend"
            description="Lower IT spend with predictable, fixed monthly pricing."
            icon={<TrendingDown size={28} strokeWidth={2} />}
          >
            <div className="mt-2 w-full">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[#006FF6] text-[9px] font-bold uppercase tracking-wider">Efficiency</span>
                <span className="text-gray-400 text-[9px]">Optimized</span>
              </div>
              <div className="w-full bg-[#E5E7EB] h-2.5 rounded-[10px] overflow-hidden shadow-sm">
                <div className="bg-[#006FF6] h-full w-[85%] rounded-[10px] shadow-[0_0_8px_rgba(0,111,246,0.3)]"></div>
              </div>
            </div>
          </ResultCard>

          {/* Row 2: Bottom 3 Cards */}
          <ResultCard
            className="md:col-span-2"
            title="Protect Revenue"
            description="Protect revenue and  productivity with rapid SLA based support for critical systems."
            icon={<ThumbsUp size={28} strokeWidth={2} />}
            footerLink="View SLAs"
          />

          <ResultCard
            className="md:col-span-2"
            title="Enhanced Security"
            description="Improve your security posture with continuous threat detection and compliance-ready processes."
            icon={<Shield size={28} strokeWidth={2} />}
            footerLink="Security Audit"
          />

          <ResultCard
            className="md:col-span-2"
            title="Boost Productivity"
            description="Boost internal productivity by freeing your team from day-to-day tech issues."
            icon={<MousePointer2 size={28} strokeWidth={2} />}
            footerLink="Efficiency Gains"
          />

        </div>
      </div>
    </section>
  );
};

export default ARResult;
