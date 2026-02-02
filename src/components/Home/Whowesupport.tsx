
import React, { useEffect, useState } from 'react';
import { 
  Users, 
  BarChart3, 
  Share2, 
  FileText, 
  Microscope, 
  Building2, 
  Stethoscope, 
  ShieldCheck, 
  Activity,
  Zap,
  Dna
} from 'lucide-react';

/**
 * LifeSciencesSupport Component
 * 
 * Dependencies:
 * - lucide-react (for icons)
 * - tailwindcss (for utility styling)
 */
const Whowesupport: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const operationalFunctions = [
    { 
      title: 'Patient Services', 
      icon: <Activity className="w-6 h-6" />, 
      delay: 'stagger-1' 
    },
    { 
      title: 'Commercial & Sales Operations', 
      icon: <BarChart3 className="w-6 h-6" />, 
      delay: 'stagger-2' 
    },
    { 
      title: 'Marketing & Field Engagement', 
      icon: <Share2 className="w-6 h-6" />, 
      delay: 'stagger-3' 
    },
    { 
      title: 'Clinical Operations', 
      icon: <FileText className="w-6 h-6" />, 
      delay: 'stagger-4' 
    },
  ];

  const ecosystem = [
    { name: 'Biopharma & Specialty Pharma', icon: <Microscope className="w-5 h-5" />, delay: 'stagger-1' },
    { name: 'CROs', icon: <Building2 className="w-5 h-5" />, delay: 'stagger-2' },
    { name: 'Medical Affairs', icon: <Stethoscope className="w-5 h-5" />, delay: 'stagger-3' },
    { name: 'Regulatory & Safety Teams', icon: <ShieldCheck className="w-5 h-5" />, delay: 'stagger-4' },
    { name: 'Healthcare Providers', icon: <Users className="w-5 h-5" />, delay: 'stagger-5' },
  ];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes pulse-soft {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(1.1); }
        }

        @keyframes moveLine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }

        @keyframes text-shine {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animate-fade-up { animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .animate-slide-left { animation: slideInLeft 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .animate-slide-right { animation: slideInRight 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-soft 4s ease-in-out infinite; }
        .animate-move-line { animation: moveLine 2s infinite linear; }

        .stagger-1 { animation-delay: 0.1s; opacity: 0; }
        .stagger-2 { animation-delay: 0.2s; opacity: 0; }
        .stagger-3 { animation-delay: 0.3s; opacity: 0; }
        .stagger-4 { animation-delay: 0.4s; opacity: 0; }
        .stagger-5 { animation-delay: 0.5s; opacity: 0; }

        .shimmer-text {
          background: linear-gradient(-45deg, #006FF6 0%, #3b82f6 25%, #006FF6 50%, #60a5fa 75%, #006FF6 100%);
          background-size: 400% 400%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: text-shine 15s ease infinite;
        }
      `}} />

      <section className="lg:flex flex-col lg:flex-row overflow-hidden bg-white selection:bg-[#006FF6]/10 font-['Plus_Jakarta_Sans',sans-serif]">
        {/* Left Side: Built for the Life Sciences Value Chain */}
        <div className="lg:w-[58%] py-16 px-8 sm:px-12 lg:px-20 xl:px-32 flex flex-col justify-center relative bg-white overflow-hidden">
          
          {/* Animated Background Decoration */}
          <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-[#006FF6]/5 rounded-full blur-[120px] animate-pulse-slow pointer-events-none"></div>
          <div className="absolute bottom-[5%] right-[10%] w-[30%] h-[30%] bg-[#006FF6]/3 rounded-full blur-[100px] animate-float pointer-events-none"></div>
          
          <div className={`relative z-10 max-w-4xl ${isLoaded ? 'animate-slide-left' : 'opacity-0'}`}>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#006FF6]/10 text-[#006FF6]">
                <Zap className="w-5 h-5 fill-[#006FF6]" />
              </div>
              <span className="text-[#006FF6] font-black tracking-[0.4em] text-[11px] uppercase leading-none">
                WHO WE SUPPORT
              </span>
            </div>
            
            <h2 className="text-5xl lg:text-5xl font-extrabold tracking-tighter text-slate-900 mb-6 leading-[1.0] group">
              <span className="">Built for the
        
                Life Sciences
                {/* <div className="absolute -bottom-2 left-0 w-full h-1 bg-[#006FF6]/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#006FF6] to-blue-400 w-1/3 animate-move-line"></div>
                </div> */}
              </span> <br />
              <span className="shimmer-text">Value Chain</span>
            </h2>

            <p className="text-lg text-slate-500 mb-12 leading-relaxed max-w-2xl font-medium">
              We support regulated life sciences organizations across critical operational functions:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {operationalFunctions.map((func, index) => (
                <div 
                  key={index}
                  className={`group relative p-6 rounded-[2rem] border border-slate-100 bg-white/50 backdrop-blur-sm hover:border-[#006FF6]/40 hover:bg-white hover:shadow-[0_40px_80px_rgba(0,111,246,0.12)] transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] overflow-hidden ${isLoaded ? 'animate-fade-up ' + func.delay : 'opacity-0'}`}
                >
                  <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.1] transition-opacity duration-700 transform group-hover:-rotate-12 pointer-events-none">
                     <Dna className="w-32 h-32 text-[#006FF6]" strokeWidth={1} />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="mb-5 w-14 h-14 flex items-center justify-center rounded-2xl bg-slate-50 text-[#006FF6] group-hover:bg-[#006FF6] group-hover:text-white transition-all duration-500 transform group-hover:rotate-[8deg] shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)] group-hover:shadow-lg group-hover:shadow-[#006FF6]/30">
                      {func.icon}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight group-hover:text-[#006FF6] transition-colors duration-300">
                      {func.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Ecosystem Support */}
        <div className="lg:w-[42%] bg-[#F8FAFC] py-16 px-8 sm:px-12 lg:px-16 xl:px-24 flex flex-col justify-center border-l border-slate-100 relative group/section">
          
          <div className="absolute inset-0 opacity-[0.3] pointer-events-none transition-opacity duration-1000 group-hover/section:opacity-[0.5]" 
               style={{ backgroundImage: 'radial-gradient(#006FF6 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
          
          <div className={`relative z-10 max-w-lg ${isLoaded ? 'animate-slide-right' : 'opacity-0'}`}>
            <h3 className="text-2xl font-black text-slate-900 mb-8 leading-[1.2] group">
              <span className="shimmer-text relative inline-block">
                Life Sciences Ecosystem
                {/* <div className="absolute -bottom-1.5 left-0 w-full h-1 bg-[#006FF6]/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#006FF6] to-blue-400 w-1/3 animate-move-line"></div>
                </div> */}
              </span> <br />
              <span className="shimmer-text">We Support:</span>
            </h3>
            
            <div className="space-y-3">
              {ecosystem.map((item, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-200/50 shadow-sm hover:shadow-2xl hover:border-[#006FF6] hover:-translate-y-1 transition-all duration-500 group cursor-default ${isLoaded ? 'animate-fade-up ' + item.delay : 'opacity-0'}`}
                >
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-blue-50 text-[#006FF6] group-hover:bg-[#006FF6] group-hover:text-white transition-all duration-500 shadow-inner group-hover:shadow-lg group-hover:shadow-[#006FF6]/20">
                    {item.icon}
                  </div>
                  <div>
                    <span className="font-extrabold text-slate-900 text-base block group-hover:text-[#006FF6] transition-colors duration-300">
                      {item.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden lg:block absolute left-[58%] top-0 w-px h-full bg-gradient-to-b from-transparent via-slate-100 to-transparent z-20">
          <div className="absolute top-1/4 left-[-4px] w-2 h-2 bg-[#006FF6] rounded-full shadow-[0_0_15px_#006FF6] animate-pulse" />
          <div className="absolute top-3/4 left-[-4px] w-2 h-2 bg-[#006FF6] rounded-full shadow-[0_0_15px_#006FF6] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
      </section>
    </>
  );
};

export default Whowesupport;
