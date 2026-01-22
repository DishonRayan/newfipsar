
import React from 'react';
import { Database,
  Building2 , 
  BrainCircuit, 
  BarChart3 
    } from 'lucide-react';
import bgelem from '../../assets/Element1.png'
// import { 
//   Database, 
//   BrainCircuit, 
//   LineChart, 
//   Activity, 
//   Sparkles 
// } from 'lucide-react';


/**
/**
 * Interface for the Service Card data
 */
interface ServiceCardProps {
  icon: React.ReactElement;
  title: string;
  subtitle: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  subtitle
}) => {
  return (
    <div
      className="
        group relative flex items-center p-6 mb-4 rounded-sm
        cursor-pointer
        bg-white shadow-md
        transition-all duration-300 ease-out
        hover:bg-[#0066FF]
        hover:-translate-y-[2px]
        hover:shadow-xl
      "
    >
      {/* Icon Container */}
      <div
        className="
          flex flex-shrink-0 items-center justify-center
          w-14 h-14 rounded-sm shadow-sm
          bg-[#F5F5F5]
          transition-all duration-300 ease-out
          group-hover:bg-white
          group-hover:scale-105
        "
      >
        {React.cloneElement(icon as React.ReactElement<any>, {
          size: 24,
          strokeWidth: 1.5,
          className:
            'text-[#0066FF] transition-transform duration-300 group-hover:scale-110'
        })}
      </div>

      {/* Text Content */}
      <div className="ml-6 transition-transform duration-300 group-hover:translate-x-1">
        <h3
          className="
            text-xl font-semibold mb-1
            text-[#1a1a1a]
            transition-colors duration-300
            group-hover:text-white
          "
        >
          {title}
        </h3>

        <p
          className="
            text-sm font-medium text-gray-500
            transition-colors duration-300
            group-hover:text-blue-100
          "
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
};

/**
 * Main Who We Are Section
 */
const Newwhoweare: React.FC = () => {
  // Index 2 is "Industry Focused", which is active by default in the reference image
  // const [activeIndex, setActiveIndex] = useState<number>(2);

  const services = [
    {
      icon: <Database />,
      title: "Data Engineering",
      subtitle: "Modernize data platforms"
    },
    {
      icon: <BarChart3  />,
      title: "Analytics",
      subtitle: "Unlock the full value of data"
    },
    {
      icon: <Building2 />,
      title: "Industry Focused",
      subtitle: "Life sciences & health care"
    },
    {
      icon: <BrainCircuit />,
      title: "AI / ML Solutions",
      subtitle: "Automate compliance"
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#F5F5F5] flex items-center py-16 px-6 md:px-12 lg:px-24 min-h-[550px]">
      
    {/* Decorative diagonal background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        
        {/* Background Image */}
        {/* <img
          src={bgelem}
          alt="Background Decoration"
          className="absolute right-0 top-0 h-full w-[70%] object-cover opacity-20"
          style={{
            clipPath: 'polygon(100% 0, 22% 0, 100% 100%)'
          }}
        /> */}
        <img
          src={bgelem}
          alt="Background Decoration"
          className="absolute right-0 top-[01%] h-full w-[70%] object-cover"
          // style={{
          //   clipPath: 'polygon(100% 0, 22% 0, 100% 100%)'
          // }}
        />

        

        {/* Soft blue overlay */}
        {/* <div
          className="absolute right-0 top-0 h-full w-[70%]"
          style={{
            background: 'rgba(0, 102, 255, 0.08)',
            clipPath: 'polygon(100% 0, 22% 0, 100% 100%)'
          }}
        /> */}
      </div>


      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-center w-full">
        
        {/* Left Content Column */}
        <div className="max-w-xl">
          <h2 className="text-[#0066FF] text-3xl md:text-5xl font-medium mb-8">
            Who We Are
          </h2>
          
          <div className="space-y-6 text-[#333] leading-relaxed text-base lg:text-lg">
            <p>
Fipsar is an industry-focused consulting firm specializing in data engineering, analytics and AI/ML solutions for life sciences and healthcare organizations
              {/* Fipsar is an industry-focused consulting firm specializing in data engineering, analytics and AI/ML solutions for life sciences and healthcare organizations. */}
            </p>
            <p>
               We help businesses modernize data platforms, automate compliance and unlock the full value of data to drive innovation and improve outcomes.

              {/* We help businesses modernize data platforms, automate compliance and unlock the full value of data to drive innovation and improve outcomes. */}
            </p>
          </div>
        </div>




        <div className="flex flex-col w-full">
  {services.map((service, index) => (
    <ServiceCard
      key={index}
      icon={service.icon}
      title={service.title}
      subtitle={service.subtitle}
    />
  ))}
</div>

      </div>
    </section>
  );
};

export default Newwhoweare;
