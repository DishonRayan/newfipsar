import React, { useRef, useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  BrainCircuit, 
  ShieldCheck, 
  Zap, 
  Globe,
  type LucideIcon 
} from 'lucide-react';

// --- Types ---
interface Insight {
  id: string;
  title: string;
  imageUrl: string;
  iconType: 'brain' | 'shield' | 'zap' | 'globe';
}

// --- Internal Data with reliable high-quality images ---
const INSIGHTS_DATA: Insight[] = [
  {
    id: '1',
    title: 'Data & AI in GxP environments',
    iconType: 'brain',
    imageUrl: 'https://images.prismic.io/ai-alliance/Z6qf0ZbqstJ9-c-1_OTDI_image.jpg?auto=format,compress',
  },
  {
    id: '2',
    title: 'Compliance-ready analytics',
    iconType: 'shield',
    imageUrl: 'https://www.controlrisks.com/-/media/corporate/images/our-thinking/insights/data-analytics-and-visualization-for-risk-based-compliance-monitoring/23508data-analytics-visualization-for-riskbased-compliance-monitoring640x640px.jpg',
  },
  {
    id: '3',
    title: 'Digital transformation in life sciences',
    iconType: 'zap',
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '4',
    title: 'Real-world case studies',
    iconType: 'globe',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
  }
];

const IconMap: Record<string, LucideIcon> = {
  brain: BrainCircuit,
  shield: ShieldCheck,
  zap: Zap,
  globe: Globe,
};

// --- Sub-Component: InsightCard ---
const InsightCard: React.FC<{ insight: Insight }> = ({ insight }) => {
  const IconComponent = IconMap[insight.iconType] || BrainCircuit;

  return (
    
    <div className="p-12 flex-shrink-0 w-64 md:w-80 aspect-[4/5] relative rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 cursor-default group/card snap-start bg-slate-50 border border-slate-100">
      {/* Background Image */}
      <img 
        src={insight.imageUrl} 
        alt={insight.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110"
      />
      
      {/* Hover Overlay Container */}
      <div className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 flex flex-col pointer-events-none">
        
        {/* Deep Blue Professional Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/95 via-blue-900/40 to-transparent" />

        {/* Floating Icon Badge with Arrow design */}
        <div className="absolute top-6 left-6 z-10 transition-transform duration-700 transform -translate-x-12 group-hover/card:translate-x-0">
          <div className="relative flex items-center">
            <div className="bg-blue-600 p-2.5 rounded-l-xl shadow-xl flex items-center justify-center">
              <IconComponent size={22} className="text-white" />
            </div>
            <svg width="18" height="42" viewBox="0 0 18 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-xl">
              <path d="M0 0L18 21L0 42V0Z" fill="#2563EB" />
            </svg>
          </div>
        </div>

        {/* Bottom Title Content */}
        <div className="mt-auto p-8 z-10 transform translate-y-8 group-hover/card:translate-y-0 transition-transform duration-500 ease-out">
          <h3 className="text-white text-lg md:text-xl font-bold leading-tight drop-shadow-lg">
            {insight.title}
          </h3>
        </div>
      </div>
    </div>
  );
};

// --- Main Exported Component ---
export const InsightsCaruosel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    // Use a ResizeObserver for better layout monitoring
    const observer = new ResizeObserver(checkScroll);
    if (scrollRef.current) observer.observe(scrollRef.current);
    return () => observer.disconnect();
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.75;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScroll, 800);
    }
  };

  return (
     <section className="bg-[#F5F5F5] py-8 px-12 w-full mx-auto">


    <div className="w-full select-none">
      {/* Header Section: Matches the "Explore expert insights" look */}
      <div className="flex flex-row items-center justify-between mb-8 px-1">
        <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Explore Expert <span className="text-blue-600">Insights</span>
        </h2>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleScroll('left')}
            disabled={!canScrollLeft}
            className={`p-2.5 rounded-full border transition-all duration-300 ${
              canScrollLeft 
                ? 'border-slate-200 text-slate-700 hover:bg-slate-50 bg-white shadow-sm cursor-pointer' 
                : 'border-slate-100 text-slate-200 bg-slate-50/50 cursor-not-allowed'
            }`}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => handleScroll('right')}
            disabled={!canScrollRight}
            className={`p-2.5 rounded-full border-2 transition-all duration-300 ${
              canScrollRight 
                ? 'border-blue-600 text-blue-600 hover:bg-blue-50 bg-white shadow-sm cursor-pointer' 
                : 'border-slate-100 text-slate-200 bg-slate-50/50 cursor-not-allowed'
            }`}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Carousel Wrapper: Ensures zero visible scrollbar */}
      <div className="relative w-full overflow-hidden">
        <div 
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-6 pt-2"
          style={{ 
            msOverflowStyle: 'none', 
            scrollbarWidth: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {INSIGHTS_DATA.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
          {/* Edge Spacer */}
          <div className="flex-shrink-0 w-4 md:w-8" />
        </div>
      </div>
    </div>
     </section>
  );
};