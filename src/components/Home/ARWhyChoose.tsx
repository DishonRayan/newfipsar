
import React from 'react';
import { 
  Headset, 
  Zap, 
  PiggyBank, 
  ShieldCheck, 
  Building2, 
  TrendingUp, 
  Activity 
} from 'lucide-react';

/**
 * Interface for the individual feature items
 */
interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

/**
 * Feature Card Component
 * Enhanced Hover: Bg changes to blue, text to white, icon to blue.
 */
const FeatureCard: React.FC<{ feature: FeatureItem }> = ({ feature }) => {
  return (
    <div className="bg-[#F5F5F5] rounded-[10px] p-6 mb-8 flex flex-col md:flex-row items-start gap-8 transition-all duration-500 group hover:bg-[#006FF6] hover:shadow-2xl hover:shadow-blue-200 hover:-translate-y-1 border border-transparent hover:border-blue-400">
      {/* Icon Container - White box */}
      <div className="flex-shrink-0 w-15 h-15 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg">
        <div className="text-gray-800 transition-colors duration-500 group-hover:text-[#006FF6]">
          {feature.icon}
        </div>
      </div>

      <div className="flex-grow">
        <h3 className="mb-[12px] text-xl font-bold text-[#000] mb-4 leading-tight transition-colors duration-500 group-hover:text-white">
          {feature.title}
        </h3>
        <p className="text-gray-600 text-lg leading-relaxed font-normal transition-colors duration-500 group-hover:text-blue-50">
          {feature.description}
        </p>
      </div>
    </div>
  );
};

/**
 * Main Comparison Section
 * Sticky left column, natural scrolling cards on the right.
 */
const ARWhyChoose: React.FC = () => {
  const features: FeatureItem[] = [
    {
      id: 'support',
      title: 'Dedicated Support',
      description: '24/7 dedicated support from certified experts',
      icon: <Headset size={36} strokeWidth={1.5} />,
    },
    {
      id: 'slas',
      title: 'Fast SLAs',
      description: 'Fast SLAs with guaranteed response and resolution times.',
      icon: <Zap size={36} strokeWidth={1.5} />,
    },
    {
      id: 'savings',
      title: 'Cost Savings',
      description: 'Significant cost savings compared to managing internal IT.',
      icon: <PiggyBank size={36} strokeWidth={1.5} />,
    },
    {
      id: 'security',
      title: 'Security & Compliance',
      description: 'Security and compliance first — supporting HIPAA, GDPR, SOC 2 and GxP-aligned data platforms for regulated life sciences organizations.',
      icon: <ShieldCheck size={36} strokeWidth={1.5} />,
    },
    {
      id: 'industry',
      title: 'Industry Expertise',
      description: 'Industry-specific expertise that understands your operational needs',
      icon: <Building2 size={36} strokeWidth={1.5} />,
    },
    {
      id: 'scalable',
      title: 'Scalable Services',
      description: 'Scalable services that grow as your business evolves.',
      icon: <TrendingUp size={36} strokeWidth={1.5} />,
    },
    {
      id: 'monitoring',
      title: 'Proactive Monitoring',
      description: 'Proactive monitoring to prevent issues before they impact operations.',
      icon: <Activity size={36} strokeWidth={1.5} />,
    },
  ];

  return (
    <>
    <section className="bg-[#FFFFFF] w-full py-12 md:py-04 px-6 sm:px-10 lg:px-16 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start relative">
        
        {/* Left Side: Sticky Title and Intro */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 min-h-[calc(100vh-6rem)] flex items-center pr-0 lg:pr-12">
          <div className="space-y-6">
            {/* <span className="inline-block px-5 py-2 text-sm font-bold tracking-widest text-[#006FF6] uppercase bg-[#006FF6]/10 rounded-full">
              The IT Standard
            </span> */}
            <h2 className="text-[#006FF6] text-5xl md:text-5xl font-extrabold tracking-tight leading-[1.05]">
              Why Choose Us
            </h2>
            {/* <div className="w-24 h-2 bg-[#006FF6] rounded-full"></div> */}
            <p className="text-gray-600 text-md md:text-lg leading-relaxed max-w-md font-light">
             
             Say goodbye to data downtime, fragmented analytics and compliance risk.<br/>
             We deliver fully managed data, analytics and AI platforms built for regulated life sciences environments.
              {/* We provide the strategic IT foundation your company needs to scale without friction, security gaps, or unexpected overhead. */}
            </p>
            
            {/* <div className="pt-8 flex flex-col gap-5">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-[#F5F5F5] group-hover:bg-[#006FF6] flex items-center justify-center text-[#006FF6] group-hover:text-white transition-all duration-300">
                  <Activity size={24} />
                </div>
                <span className="text-gray-900 font-bold text-lg">99.9% Uptime Guaranteed</span>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-[#F5F5F5] group-hover:bg-[#006FF6] flex items-center justify-center text-[#006FF6] group-hover:text-white transition-all duration-300">
                  <ShieldCheck size={24} />
                </div>
                <span className="text-gray-900 font-bold text-lg">Compliance-Ready Infrastructure</span>
              </div>
            </div> */}
          </div>
        </div>

        {/* Right Side: Feature Cards */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="mb-10 lg:mb-14 text-center">
            <h3 className="capitalize text-[#006FF6] text-4xl md:text-4xl font-bold tracking-tight">
              What makes us different
            </h3>
            {/* <div className="w-16 h-1 bg-[#006FF6] mt-4 rounded-full opacity-30"></div> */}
          </div>
          
          <div className="space-y-2">
            {features.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>

          {/* Call to action card */}
          {/* <div className="mt-12 p-12 bg-gray-900 rounded-[3rem] text-white flex flex-col lg:flex-row items-center justify-between gap-10 overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#006FF6]/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="relative z-10 text-center lg:text-left">
              <h4 className="text-3xl font-bold mb-3">Ready to upgrade your IT?</h4>
              <p className="text-gray-400 text-lg">Book a free discovery session with our engineers.</p>
            </div>
            <button className="relative z-10 bg-[#006FF6] text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-500 transition-all active:scale-95 shadow-xl shadow-blue-900/20 whitespace-nowrap">
              Schedule Consultation
            </button>
          </div> */}
        </div>

      </div>
    </section>
    
    
        <section className="bg-white flex flex-col">
      {/* Header Section with Blue Title - Border color updated to #F5F5F5 */}
      <header 
        className="py-8 px-4 md:px-12 text-center border-y" 
        style={{ borderColor: '#F5F5F5' }}
      >
        <h1 className="text-3xl md:text-5xl font-medium tracking-tight" style={{ color: '#006FF6' }}>
          Your Data & Analytics Platforms, Fully Managed
        </h1>
      </header>

      {/* Main Content Grid with Vertical Split - Border color updated to #F5F5F5 */}
      <div 
        className="grid grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto w-full border-x-0" 
        style={{ borderColor: '#F5F5F5' }}
      >
        
        {/* Left Column: Description and Call to Action */}
        <div className="p-6 md:p-12 lg:p-16 flex flex-col justify-start space-y-6">
          <div className="max-w-md">
            <p className="text-gray-600 text-md md:text-lg leading-relaxed mb-6">
                From data platforms and analytics systems to cloud operations and compliance controls, we take full ownership of your data ecosystem. 
              {/* From data platforms and analytics systems to cloud operations and compliance controls, we take full ownership of your data ecosystem. */}
            </p>
            
            <button 
              className="group inline-flex items-center gap-3 px-6 py-2.5 rounded-sm border-2 font-medium transition-all hover:bg-blue-50"
              style={{ borderColor: '#006FF6', color: '#006FF6' }}
            >
              Partner With Us
              <svg 
                className="w-4 h-4 transition-transform group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          {/* AI Strategy Consultant Drawer */}
         
        </div>

        {/* Right Column: Features with Vertical Border - Border color updated to #F5F5F5 */}
        <div 
          className="relative p-6 md:p-12 lg:p-16 border-t md:border-t-0 md:border-l flex flex-col items-center md:items-end justify-center space-y-4"
          style={{ borderColor: '#F5F5F5' }}
        >
          
          <div 
            className="capitalize px-6 py-3 rounded-sm text-md md:text-lg font-normal shadow-sm transition-all hover:translate-x-[-4px] w-full md:w-auto text-center md:text-right"
            style={{ backgroundColor: '#F5F5F5', color: '#000000' }}
          >
            Predictable cost.
          </div>

          <div 
            className="capitalize px-6 py-3 rounded-sm text-md md:text-lg font-normal shadow-sm mr-0 md:mr-6 transition-all hover:translate-x-[-4px] w-full md:w-auto text-center md:text-right"
            style={{ backgroundColor: '#F5F5F5', color: '#000000' }}
          >
            One trusted partner.
          </div>

          <div 
            className="capitalize px-6 py-3 rounded-sm text-md md:text-lg font-normal shadow-sm mr-0 md:mr-12 transition-all hover:translate-x-[-4px] w-full md:w-auto text-center md:text-right"
            style={{ backgroundColor: '#F5F5F5', color: '#000000' }}
          >
            Compliance-ready operations.
          </div>

        </div>
      </div>
    </section>
    </>
  );
};

export default ARWhyChoose;
