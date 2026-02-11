
import React from 'react';

/**
 * Data structure for the industry cards
 */
interface IndustryCard {
  id: number;
  title: string;
  imageUrl: string;
  isFeatured?: boolean;
}

/**
 * IndustriesSection component
 * Implements a compact layout with minimized whitespace.
 * Images are clean by default, revealing titles and details only on hover.
 */
const BelowheroNew: React.FC = () => {
  const industries: IndustryCard[] = [
    {
      id: 1,
      title: 'Biopharma & Specialty Pharma',
      imageUrl: 'https://images.unsplash.com/photo-1579154234431-3014679f2603?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 2,
      title: 'Contract Research Organizations (CROs)',
      imageUrl: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 3,
      title: 'Medical Affairs',
      imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 4,
      title: 'Regulatory & Safety Teams',
      imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 5,
      title: 'Healthcare Providers',
      imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200',
      isFeatured: true,
    },
  ];

  const bgImageUrl = "https://img.freepik.com/free-vector/digital-bio-technology-medical-care-banner-with-dna-molecule-vector_1017-48275.jpg?semt=ais_hybrid&w=740&q=80";

  return (
    <section 
      className="relative py-10 overflow-hidden flex items-center justify-center bg-white"
    >
      {/* Background Image Layer: Full opacity, constrained to section bounds */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-100 pointer-events-none"
        style={{ backgroundImage: `url(${bgImageUrl})` }}
      />
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header with reduced bottom margin */}
        <div className="text-center mb-10">
          <span className="text-[#006FF6] font-extrabold tracking-[0.3em] uppercase text-[10px] mb-2 block">
            Our Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
            Industries
          </h2>
          <div className="w-16 h-1 bg-[#006FF6] mx-auto mt-4 rounded-full shadow-[0_4px_12px_rgba(0,111,246,0.3)]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Grid for Small Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {industries
              .filter((i) => !i.isFeatured)
              .map((industry) => (
                <div
                  key={industry.id}
                  className="group relative overflow-hidden rounded-2xl shadow-lg bg-white aspect-[16/10] cursor-pointer transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl"
                >
                  {/* Image layer */}
                  <img
                    src={industry.imageUrl}
                    alt={industry.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Content revealed on hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    <div className="flex items-center gap-2 mb-1.5">
                       <div className="h-[2px] w-5 bg-[#006FF6]" />
                       <span className="text-[#006FF6] text-[10px] font-bold uppercase tracking-widest">Segment</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-white text-lg font-bold leading-tight">
                        {industry.title}
                      </h3>
                      <svg 
                        className="w-4 h-4 text-[#006FF6]" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Border Accent */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#006FF6]/30 rounded-2xl transition-all duration-500 pointer-events-none" />
                </div>
              ))}
          </div>

          {/* Featured Card */}
          <div className="lg:col-span-4">
            {industries
              .filter((i) => i.isFeatured)
              .map((industry) => (
                <div
                  key={industry.id}
                  className="group relative h-full min-h-[350px] overflow-hidden rounded-2xl shadow-xl bg-white cursor-pointer transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl"
                >
                  <img
                    src={industry.imageUrl}
                    alt={industry.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Shine Sweep */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/10 to-transparent z-10" />

                  {/* Content revealed on hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 z-20 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                    <span className="text-[#006FF6] text-[11px] font-black uppercase tracking-[0.2em] mb-2 block">Featured</span>
                    <h3 className="text-white text-2xl md:text-3xl font-black leading-none tracking-tighter mb-4">
                      {industry.title}
                    </h3>
                    
                    <div className="flex items-center gap-3">
                      <div className="h-0.5 bg-[#006FF6] w-12 transition-all duration-500 group-hover:w-16" />
                      <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest">
                        View Details
                      </span>
                    </div>
                  </div>

                  <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.05)] pointer-events-none group-hover:shadow-[inset_0_0_120px_rgba(0,111,246,0.05)] transition-all duration-500" />
                </div>
              ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default BelowheroNew;
