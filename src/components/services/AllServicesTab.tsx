
import React, { useState, useRef, useEffect } from 'react';

  import snowflake    from '../../assets/dataEngineringIcons/SnowFlack.svg'
  import Talend       from '../../assets/dataEngineringIcons/Talend.svg'
  import Databricks  from '../../assets/dataEngineringIcons/Dataricks.svg'
  import aws          from '../../assets/dataEngineringIcons/AWS.svg'
  import apiint       from '../../assets/dataEngineringIcons/APIIntegrations.svg'

import powerbi  from '../../assets/BIicons/Power BI.svg' 
import Qliksense from '../../assets/BIicons/Sense.svg' 
import tableai      from '../../assets/BIicons/Tableau.svg' 

import python   from '../../assets/AiIcons/Python.svg'
import mlplatfrom from '../../assets/AiIcons/MLPlatforms.svg'
import llm          from '../../assets/AiIcons/LLMFrameworks.svg'
import awsbed       from '../../assets/AiIcons/AWSBedrock.svg'
import vertex       from '../../assets/AiIcons/VertexAI.svg'



import hipaa  from '../../assets/DataGovernacIcons/HIPAA.svg' 
import gdpr  from '../../assets/DataGovernacIcons/GDPR.svg' 
import soc2  from '../../assets/DataGovernacIcons/SOC2.svg' 
import gxp  from '../../assets/DataGovernacIcons/GxP.svg' 
import phi  from '../../assets/DataGovernacIcons/PHIProtection.svg' 


import dbv2 from '../../assets/busineevalue/de/bv2.jpg'
import dbv3 from '../../assets/busineevalue/de/bv3.avif'
import dbv4 from '../../assets/busineevalue/de/bv4.png'
import dbv1 from '../../assets/busineevalue/de/bv11.png'

import bv1 from '../../assets/busineevalue/bi/bbv1.webp'
import bv2 from '../../assets/busineevalue/bi/bbv2.webp'
import bv3 from '../../assets/busineevalue/bi/bbv3.jpg'
import bv4 from '../../assets/busineevalue/bi/bbv4.webp'

import av1 from '../../assets/busineevalue/ai//abbv1.jpg'
import av2 from '../../assets/busineevalue/ai/abv2.jpg'
import av3 from '../../assets/busineevalue/ai/abv3.avif'
import av4 from '../../assets/busineevalue/ai/abv4.png'

import sv1 from '../../assets/busineevalue/salesforce/sbv1.png'
import sv2 from '../../assets/busineevalue/salesforce/sbv2.webp'
import sv3 from '../../assets/busineevalue/salesforce/sbv3.webp'
import sv4 from '../../assets/busineevalue/salesforce/sbv4.jpg'

import dgv1 from '../../assets/busineevalue/dg/dgbv1.jpg'
import dgv2 from '../../assets/busineevalue/dg/dgbv2.jpg'
import dgv3 from '../../assets/busineevalue/dg/dgbv3.jpg'
import dgv4 from '../../assets/busineevalue/dg/dgbv4.avif'


import sfsv1 from '../../assets/Enterprise Systems/image 18.png'
import sfsv2 from '../../assets/Enterprise Systems/image 19.png'
import sfsv3 from '../../assets/salefroceicons/sficon3.png'
import sfsv4 from '../../assets/salefroceicons/cloud.png'


// --- SELF-CONTAINED TYPES & CONSTANTS ---
export const TabId = {
  DataEngineering: 'data-engineering',
  BI: 'business-intelligence',
  AI: 'ai-machine-learning',
  Salesforce: 'salesforce-life-science',
  Governance: 'data-governance',
  Platform: 'data-platform',
  Transformation: 'digital-transformation'
} as const;

export type TabIdType = typeof TabId[keyof typeof TabId];

export interface TabConfig {
  id: TabIdType;
  label: string;
}

interface TechItem {
  icon: string;
  color: string;
  label: string;
}

interface Deliverable {
  label: string;
  highlight?: string;
  icon?: string;
}

interface BusinessValue {
  title: string;
  image: string;
}

interface ServiceCoverageItem {
  text: string;
}

interface TabDetail {
  title: string;
  description: string;
  detailedTitle: string;
  detailedText: string;
  bgImage: string;
  technologies?: TechItem[];
  deliverables: Deliverable[];
  businessValues: BusinessValue[];
  serviceCoverage?: ServiceCoverageItem[];
}

export const TABS: TabConfig[] = [
  { id: TabId.DataEngineering, label: 'Data Engineering & Integration' },
  { id: TabId.BI, label: 'Business Intelligence & Visualization' },
  { id: TabId.AI, label: 'AI & Machine Learning' },
  { id: TabId.Salesforce, label: 'Salesforce Life Science' },
  { id: TabId.Governance, label: 'Data Governance' },
  { id: TabId.Platform, label: 'Data Platform Managed Services' },
  { id: TabId.Transformation, label: 'Digital Transformation' },
];

const TAB_CONTENT: Record<TabIdType, TabDetail> = {
  [TabId.DataEngineering]: {
    title: "Secure, Scalable, AI-Ready Data Foundations",
    description: "Life sciences organizations rely on complex, fragmented and highly regulated data.",
    detailedTitle: "Fipsar Designs & Implements",
    detailedText: "Enterprise-grade data platforms that unify clinical, commercial and operational data into a trusted, single source of truth.",
    bgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop",
    technologies: [
      { icon: snowflake, color: '#29B5E8', label: 'Snowflake' },
      { icon: Talend, color: '#FF5A5F', label: 'Talend' },
      { icon: Databricks, color: '#FF3621', label: 'Databricks' },
      { icon: aws, color: '#FF9900', label: 'AWS' },
    //   { icon: 'fa-database', color: '#4479A1', label: 'SQL' },
      { icon: apiint, color: '#6366F1', label: 'APIs' }
    ],
    deliverables: [
      { label: "End-to-end ETL / ELT data pipelines", icon: "fa-diagram-project" },
      { label: "Real-time and batch integrations", icon: "fa-bolt" },
      { label: "Cloud data architecture & migration", icon: "fa-cloud-arrow-up" },
      { label: "Snowflake & Talend implementations", icon: "fa-snowflake" },
      { label: "Master data integration", icon: "fa-sitemap" },
      { label: "Automated ingestion workflows", icon: "fa-gears" },
      { label: "Performance tuning & optimization", icon: "fa-gauge-high" },
      { label: "Data validation & quality frameworks", icon: "fa-check-double" }
    ],
    businessValues: [
      { title: "Faster access to trusted data", image:dbv1},
      { title: "Unified data silos & compliance", image: dbv2 },
      { title: "Scalable, compliant architecture", image: dbv3 },
      { title: " AI-ready data foundation", image: dbv4 }
    ]
  },
  [TabId.BI]: {
    title: "Turn Trusted Data into Actionable Insights",
    description: "We help life sciences teams transform governed data into clear, defensible insights through dashboards, automated reporting, and analytics platforms.",
    detailedTitle: "Fipsar Visualizes & Delivers",
    detailedText: "Bespoke dashboards and predictive analytics that empower stakeholders to make data-backed decisions with confidence.",
    bgImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop",
    technologies: [
      { icon: powerbi, color: '#F2C811', label: 'Power BI' },
      { icon: Qliksense, color: '#009139', label: 'Qlik Sense' },
      { icon: tableai, color: '#E97627', label: 'Tableau' }
    ],
    deliverables: [
      { label: "Interactive dashboards for operations & business teams", icon: "fa-chart-line" },
      { label: "Executive and board-level reporting", icon: "fa-eye" },
      { label: "KPI frameworks and performance tracking", icon: "fa-bullseye" },
      { label: "Self-service analytics enablement", icon: "fa-user-gear" },
      { label: "Automated reporting pipelines", icon: "fa-mobile-screen" },
      { label: "Data storytelling and visualization optimization", icon: "fa-paper-plane" },
      { label: "BI training and enablement", icon: "fa-wand-magic-sparkles" },
      { label: "Data Silo Visual Consolidation", icon: "fa-unlock-keyhole" }
    ],
    businessValues: [
      { title: "Faster, data-driven decisions", image: bv1 },
      { title: " Reduced manual reporting", image: bv2 },
      { title: "Improved transparency and alignment", image: bv3 },
      { title: "Reliable, audit-ready analytics", image: bv4 }
    ]
  },
  [TabId.AI]: {
    title: "Responsible AI for Regulated Environments",
    description: "Fipsar helps organizations embed AI and machine learning into core life sciences workflows—responsibly, securely, and at scale.",
    detailedTitle: "Fipsar Trains & Deploys",
    detailedText: "Our AI solutions are designed with governance, explainability, and compliance at the center.",
    bgImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop",
    technologies: [
      { icon: python, color: '#3776AB', label: 'Python' },
      { icon: mlplatfrom, color: '#9C27B0', label: 'ML Platforms' },
      { icon: llm, color: '#10B981', label: 'LLM Frameworks' },
      { icon: awsbed, color: '#FF9900', label: 'AWS Bedrock' },
      { icon: vertex, color: '#4285F4', label: 'Vertex AI' }
    ],
    deliverables: [
      { label: "Predictive analytics and forecasting", icon: "fa-robot" },
      { label: "Generative AI for business automation", icon: "fa-brain" },
      { label: "Recommendation and personalization engines", icon: "fa-user-gear" },
      { label: "Intelligent document processing", icon: "fa-comments" },
      { label: "Conversational AI and analytics", icon: "fa-face-smile" },
      { label: "MLOps and AI pipeline orchestration", icon: "fa-triangle-exclamation" },
      { label: "Model monitoring and optimization", icon: "fa-infinity" },
      { label: "AI governance and risk controls", icon: "fa-gears" }
    ],
    businessValues: [
      { title: "Faster insights and foresight", image: av1 },
      { title: " Reduced manual effort", image: av2 },
      { title: "Scalable, governed automation", image: av3 },
      { title: " Enterprise-ready AI deployment", image: av4 }
    ]
  },
  [TabId.Salesforce]: {
    title: "Connected, Compliant Commercial & Patient Operations",
    description: "We design, implement, and support Salesforce Life Sciences and Health Cloud solutions that unify commercial, medical, and patient data.",
    detailedTitle: "Fipsar Optimizes & Integrates",
    detailedText: "We design, implement, and support Salesforce Life Sciences and Health Cloud solutions that unify commercial, medical, and patient data.",
    bgImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2000&auto=format&fit=crop",
    technologies: [
      { icon: sfsv1, color: '#00A1E0', label: 'Life Sciences Cloud' },
      { icon: sfsv2, color: '#EF4444', label: 'Health Cloud' },
      { icon: sfsv3, color: '#00A1E0', label: 'CRM Analytics' },
      { icon: sfsv4, color: '#00A1E0', label: 'Service Cloud' }
    ],
    deliverables: [
      { label: "Salesforce Life Sciences Cloud implementation", icon: "fa-heart-pulse" },
      { label: "Health Cloud for patient and care programs", icon: "fa-users-viewfinder" },
      { label: "CRM data integration and 360° views", icon: "fa-flask-vial" },
      { label: "Embedded analytics and insights", icon: "fa-tower-broadcast" },
      { label: "Workflow automation", icon: "fa-hand-holding-medical" },
      { label: "Compliance-ready configurations", icon: "fa-file-shield" },
      { label: "Salesforce managed services", icon: "fa-headset" },
      { label: "Actionable CRM Analytics", icon: "fa-magnifying-glass-chart" }
    ],
    businessValues: [
      { title: "Unified HCP and patient views", image: sv1 },
      { title: "Improved engagement and insights", image: sv2 },
      { title: " Compliance-ready CRM operations", image: sv3 },
      { title: " Scalable commercial platforms", image: sv4 }
    ]
  },
  [TabId.Governance]: {
    title: "Trusted, Secure & Audit-Ready Data",
    description: " Fipsar helps organizations establish data governance frameworks that ensure regulatory compliance, data security, and enterprise trust.",
    detailedTitle: "Fipsar Audits & Secures",
    detailedText: "Robust governance frameworks that protect your most sensitive assets while maintaining operational agility.",
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
    technologies: [
      { icon: hipaa, color: '#F59E0B', label: 'HIPAA' },
      { icon: gdpr, color: '#3B82F6', label: 'GDPR' },
      { icon: soc2, color: '#64748B', label: 'SOC 2' },
      { icon: gxp, color: '#10B981', label: 'GxP' },
      { icon: phi, color: '#EF4444', label: 'PHI Protection' }
    ],
    deliverables: [
      { label: "Data governance strategy & frameworks", icon: "fa-gavel" },
      { label: "Metadata management & lineage", icon: "fa-book" },
      { label: "Continuous governance monitoring", icon: "fa-database" },
      { label: "Role-based access & security models", icon: "fa-user-shield" },
      { label: "Compliance implementation & audit readiness", icon: "fa-route" },
      { label: "Privacy & data protection controls", icon: "fa-key" },
      { label: "Risk assessment & mitigation", icon: "fa-clipboard-check" },
      { label: "Policy development & enforcement", icon: "fa-star" }
    ],
    businessValues: [
      { title: "Reduced regulatory risk",        image: dgv1},
      { title: " Faster audits & approvals",      image: dgv2},
      { title: "Improved data confidence",       image: dgv3},
      { title: "Enterprise visibility & control", image: dgv4}
    ]
  },
  [TabId.Platform]: {
    title: "24×7 Reliable, Compliant Operations",
    description: "Fipsar provides end-to-end managed services to keep your data platforms, analytics systems, and cloud environments secure, stable, and optimized.",
    detailedTitle: "Fipsar Monitors & Maintains",
    detailedText: "24/7 proactive management ensuring 99.9% uptime and peak performance for your entire data ecosystem.",
    bgImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?q=80&w=2000&auto=format&fit=crop",
    deliverables: [],
    businessValues: [],
    serviceCoverage: [
      { text: "Data pipelines & Integrations" },
      { text: "BI & Analytics platforms integrations" },
      { text: "Databases & Cloud environments" },
      { text: "Reporting & Dashboards" }
    ]
  },
  [TabId.Transformation]: {
    title: "Legacy to Future: Digital Evolution",
    description: "Modernize outdated systems without disrupting your core business operations.",
    detailedTitle: "Fipsar Reimagines & Builds",
    detailedText: "A comprehensive digital roadmap that leverages cloud-native technologies to drive sustainable innovation.",
    bgImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2000&auto=format&fit=crop",
    deliverables: [
      { label: "Digital Modernization Roadmaps", icon: "fa-map" },
      { label: "Legacy System Modernization", icon: "fa-microchip" },
      { label: "Agile Transformation Consulting", icon: "fa-users-gear" },
      { label: "Customer Experience UX Design", icon: "fa-palette" },
      { label: "Rapid Innovation Lab Services", icon: "fa-vial-circle-check" },
      { label: "Business Model Transformation", icon: "fa-arrows-spin" },
      { label: "Enterprise Workflow Automation", icon: "fa-gears" },
      { label: "Digital Change Management", icon: "fa-shuffle" }
    ],
    businessValues: [
      { title: "Modernized digital core", image: dgv1 },
      { title: "Agile organizational speed", image: dgv2 },
      { title: "Elevated user experience", image: dgv3 },
      { title: "Sustainable innovation lab", image: dgv4 }
    ]
  }
};

// --- SUB-COMPONENTS ---

const ServiceVisual: React.FC<{ tabId: TabIdType }> = ({ tabId }) => {
  const renderIcon = () => {
    switch(tabId) {
      case TabId.DataEngineering:
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              <linearGradient id="dataGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4DA6FF" />
                <stop offset="100%" stopColor="#006FF6" />
              </linearGradient>
            </defs>
            <path d="M100 40 L152 70 L152 130 L100 160 L48 130 L48 70 Z" fill="url(#dataGrad)" fillOpacity="0.7" className="animate-float" />
            {[0, 120, 240].map((angle, idx) => (
              <rect key={idx} x="90" y="10" width="20" height="20" rx="4" fill="#AEE1FF" transform={`rotate(${angle + 30} 100 100)`} className="animate-spin-slow" style={{ transformOrigin: 'center', animationDuration: '10s' }} />
            ))}
            <circle cx="100" cy="100" r="12" fill="#1e293b" stroke="#AEE1FF" strokeWidth="2.5" />
          </svg>
        );
      case TabId.AI:
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              <radialGradient id="neuralGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#AEE1FF" />
                <stop offset="100%" stopColor="#006FF6" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="30" fill="url(#neuralGrad)" fillOpacity="0.8" className="animate-float" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => (
              <g key={idx} transform={`rotate(${angle} 100 100)`}>
                <line x1="100" y1="70" x2="100" y2="40" stroke="#4DA6FF" strokeWidth="2" strokeDasharray="4 4" className="opacity-60" />
                <circle cx="100" cy="35" r="8" fill="#4DA6FF" className="animate-pulse" style={{ animationDelay: `${idx * 0.3}s` }} />
              </g>
            ))}
            <circle cx="100" cy="100" r="10" fill="#1e293b" stroke="#AEE1FF" strokeWidth="2" />
          </svg>
        );
      case TabId.BI:
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <rect x="40" y="100" width="20" height="60" fill="#4DA6FF" className="animate-float" style={{ animationDelay: '0s' }} />
            <rect x="70" y="70" width="20" height="90" fill="#006FF6" className="animate-float" style={{ animationDelay: '0.2s' }} />
            <rect x="100" y="40" width="20" height="120" fill="#AEE1FF" className="animate-float" style={{ animationDelay: '0.4s' }} />
            <circle cx="140" cy="60" r="35" fill="none" stroke="#006FF6" strokeWidth="6" strokeDasharray="10 5" className="animate-spin-slow" style={{ animationDuration: '8s' }} />
            <path d="M140 35 L140 85 M115 60 L165 60" stroke="#006FF6" strokeWidth="4" />
          </svg>
        );
      case TabId.Salesforce:
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path d="M50 120 Q50 80 90 80 Q100 60 130 60 Q160 60 170 90 Q190 90 190 120 Q190 150 150 150 L70 150 Q50 150 50 120" fill="#00A1E0" fillOpacity="0.7" className="animate-float" />
            <circle cx="120" cy="115" r="15" fill="white" fillOpacity="0.9" />
            <path d="M112 115 H128 M120 107 V123" stroke="#EF4444" strokeWidth="3" />
          </svg>
        );
      case TabId.Governance:
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path d="M100 30 L160 50 V110 Q160 150 100 175 Q40 150 40 110 V50 Z" fill="#006FF6" fillOpacity="0.7" className="animate-float" />
            <rect x="85" y="80" width="30" height="40" rx="4" fill="white" />
            <path d="M90 80 V70 Q90 60 100 60 Q110 60 110 70 V80" fill="none" stroke="white" strokeWidth="5" />
            <circle cx="100" cy="100" r="4" fill="#006FF6" />
          </svg>
        );
      case TabId.Platform:
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {[60, 100, 140].map((y, idx) => (
              <rect key={idx} x="40" y={y} width="120" height="25" rx="4" fill={idx === 1 ? "#006FF6" : "#4DA6FF"} fillOpacity="0.8" className="animate-float" style={{ animationDelay: `${idx * 0.2}s` }} />
            ))}
            {[60, 100, 140].map((y, idx) => (
              <circle key={idx} cx="55" cy={y + 12.5} r="3" fill="white" className="animate-pulse" />
            ))}
            <path d="M100 20 V50 M100 165 V185" stroke="#AEE1FF" strokeWidth="2" strokeDasharray="4 4" />
          </svg>
        );
      case TabId.Transformation:
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path d="M40 160 L100 40 L160 160" fill="none" stroke="#006FF6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="100" cy="40" r="15" fill="#4DA6FF" className="animate-pulse" />
            <path d="M100 40 V160" stroke="#4DA6FF" strokeWidth="4" strokeDasharray="8 8" />
            <path d="M70 100 Q100 80 130 100" fill="none" stroke="#AEE1FF" strokeWidth="4" className="animate-float" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative w-40 h-40 md:w-56 md:h-56 lg:w-64 lg:h-64 flex items-center justify-center animate-pulse-slow">
      <div className="relative z-10 w-full h-full drop-shadow-[0_0_40px_rgba(77,166,255,0.5)]">
        {renderIcon()}
      </div>
    </div>
  );
};

const ServiceCoverageSection: React.FC<{ items: ServiceCoverageItem[] }> = ({ items }) => {
  return (
    <section className="bg-[#F5F5F5] py-16 md:py-20 px-6 md:px-12 relative overflow-hidden flex flex-col items-center">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#006FF6 1px, transparent 1px)`, backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/30 rounded-full blur-[120px] -mr-80 -mt-80 pointer-events-none"></div>
      
      <div className="w-full max-w-[1400px] relative z-10">
        <div className="mb-12 text-center md:text-left">
          <div className="inline-flex items-center gap-3 mb-4">
             <div className="w-8 h-[2px] bg-[#006FF6]"></div>
             <span className="text-[#006FF6] font-black uppercase tracking-[0.3em] text-[10px] bg-blue-50/50 px-3 py-1 rounded-full border border-blue-100">Scope of Service</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-[1.1] tracking-tighter">
            Service <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#006FF6] to-[#4DA6FF]">Coverage</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative items-stretch">
          {items.map((item, idx) => {
            const parts = item.text.split(' & ');
            
            return (
              <div 
                key={idx}
                className={`
                  flex items-center justify-between h-full
                  bg-white rounded-[1.75rem] px-8 py-6
                  shadow-[0_4px_25px_rgba(0,0,0,0.03)]
                  border border-slate-100 backdrop-blur-sm
                  transition-all duration-300 ease-out
                  hover:shadow-[0_20px_40px_-10px_rgba(0,111,246,0.08)] 
                  hover:-translate-y-1.5
                  group cursor-default w-full
                `}
              >
                <div className="flex flex-col flex-1">
                  <div className="w-8 h-[2px] bg-blue-100 mb-3 transition-all group-hover:w-12 group-hover:bg-[#006FF6] rounded-full"></div>
                  <p className="text-slate-800 text-lg md:text-xl font-bold tracking-tight leading-snug">
                    {parts[0]} <span className="text-[#006FF6] font-black italic">&</span> {parts[1]}
                  </p>
                </div>
                
                <div className="shrink-0 ml-6 transition-all duration-500 group-hover:scale-105">
                  <div className="w-14 h-14 bg-[#F8F9FB] rounded-xl flex items-center justify-center shadow-sm border border-slate-50 group-hover:bg-white group-hover:border-[#006FF6]/30 transition-all">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-500 group-hover:rotate-6">
                      <circle cx="12" cy="7" r="3" stroke="#006FF6" strokeWidth="2" className="group-hover:fill-blue-50 transition-colors"/>
                      <circle cx="6" cy="16" r="3" stroke="#4DA6FF" strokeWidth="2"/>
                      <circle cx="18" cy="16" r="3" stroke="#4DA6FF" strokeWidth="2"/>
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const WhatYouGetSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const items = [
    { icon: '24/7', label: '24×7 monitoring\n& support', isText: true },
    { icon: 'fa-brands fa-slack', label: 'SLA-driven incident\nmanagement' },
    { icon: 'fa-solid fa-right-left', label: 'Change & release\nmanagement' },
    { icon: 'fa-solid fa-gear', label: 'Automation & cost\noptimization' },
    { icon: 'fa-solid fa-file-invoice', label: 'Documentation &\nknowledge transfer' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <section className="bg-slate-50/50 py-16 md:py-20 px-6 md:px-12 flex flex-col items-center overflow-hidden relative">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(#006FF6 1px, transparent 1px), linear-gradient(90deg, #006FF6 1px, transparent 1px)`, backgroundSize: '60px 60px' }}></div>
      
      <div className="w-full max-w-[1400px] relative z-10">
        <div className="mb-12 md:mb-16 text-center md:text-left">
          <div className="inline-flex items-center gap-2 mb-4 animate-slideUp">
             <div className="w-1.5 h-1.5 rounded-full bg-[#006FF6]"></div>
             <span className="text-[#006FF6] font-black uppercase tracking-[0.2em] text-[10px]">Operations Advantage</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight animate-slideUp">
            What <span className="text-[#006FF6]">You Get</span>
          </h2>
        </div>
        
        <div className="relative">
          <div className="absolute top-[108px] left-0 h-0 border-t-2 border-dashed border-slate-200/80 z-0 hidden md:block animate-drawRoad"></div>
          
          <div className="flex flex-col md:flex-row justify-between relative z-10 gap-16 md:gap-0">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div 
                  key={idx} 
                  className={`flex-1 flex flex-col items-center group relative opacity-0 animate-milestonePop transition-all duration-700 ${isActive ? 'scale-105 z-20' : 'scale-100 z-10'}`}
                  style={{ animationDelay: `${0.4 + idx * 0.15}s` }}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <div className={`w-24 h-24 border border-dashed rounded-[1.5rem] flex items-center justify-center mb-6 transition-all duration-500 shadow-sm backdrop-blur-sm
                    ${isActive 
                      ? 'border-[#006FF6] bg-white shadow-[0_20px_40px_-10px_rgba(0,111,246,0.15)] -translate-y-3' 
                      : 'bg-white border-slate-300 hover:border-[#006FF6]/50'}
                  `}>
                    {item.isText ? (
                      <span className={`text-2xl font-black tracking-tighter transition-colors duration-500 ${isActive ? 'text-[#006FF6]' : 'text-slate-800'}`}>{item.icon}</span>
                    ) : (
                      <i className={`${item.icon} text-2xl transition-all duration-500 ${isActive ? 'text-[#006FF6] scale-110' : 'text-slate-800'}`}></i>
                    )}
                  </div>
                  
                  <div className="relative w-full h-6 mb-6 flex items-center justify-center">
                      <div className={`w-3.5 h-3.5 rounded-full border-[3px] border-white ring-1 transition-all duration-500 
                        ${isActive 
                          ? 'bg-[#006FF6] ring-[#006FF6]/30 scale-125' 
                          : 'bg-slate-400 ring-slate-200'}
                      `}></div>
                  </div>

                  <div className="flex flex-row items-start gap-2 max-w-[180px] md:mx-auto">
                     <p className={`text-[13px] md:text-[14px] font-bold leading-[1.4] text-center md:text-left transition-all duration-500 whitespace-pre-line
                        ${isActive ? 'text-slate-900 scale-105' : 'text-slate-500'}
                     `}>
                      {item.label}
                     </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const DeliveryCard: React.FC<{ item: Deliverable }> = ({ item }) => (
  <div className="group bg-white border border-slate-100 w-full max-w-[280px] lg:w-72  rounded-[1.75rem] flex flex-row items-center p-2 shadow-lg shadow-blue-900/10 transition-all duration-300 hover:z-30 hover:bg-white hover:shadow-2xl hover:border-blue-400 transform hover:scale-105 backdrop-blur-sm">
    <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-blue-600 shrink-0 shadow-inner group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300">
       <i className={`fa-solid ${item.icon || 'fa-cube'} text-xl`}></i>
    </div>
    <div className="ml-4 text-left flex-1 pointer-events-none">
      <h5 className="text-slate-700 text-[16px] font-bold tracking-tight leading-tight transition-colors group-hover:text-slate-900">
        {item.label}
      </h5>
      {item.highlight && (
        <span className="text-blue-600 text-[9px] font-black mt-1.5 inline-block uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100/50">
          {item.highlight}
        </span>
      )}
    </div>
  </div>
);

const BusinessValueSlider: React.FC<{ values: BusinessValue[] }> = ({ values }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % values.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + values.length) % values.length);
  };

  useEffect(() => {
    if (values.length <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, 6000); 
    return () => clearInterval(timer);
  }, [values.length, currentIndex]);

  if (values.length === 0) return null;

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {values.length > 1 && (
        <>
          <button 
            onClick={handlePrev}
            className="absolute left-[-1rem] md:left-2 z-50 w-11 h-11 rounded-full border border-gray-200 bg-white/95 flex items-center justify-center text-gray-700 hover:text-blue-600 hover:border-blue-500 transition-all shadow-md active:scale-90"
            aria-label="Previous slide"
          >
            <i className="fa-solid fa-chevron-left text-sm"></i>
          </button>
          
          <button 
            onClick={handleNext}
            className="absolute right-[-1rem] md:right-2 z-50 w-11 h-11 rounded-full border border-blue-400 bg-white/95 flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-all shadow-md active:scale-90"
            aria-label="Next slide"
          >
            <i className="fa-solid fa-chevron-right text-sm"></i>
          </button>
        </>
      )}

      <div className="flex items-center justify-center gap-4 w-full max-w-[850px] relative">
        {values.map((val, idx) => {
          let offset = idx - currentIndex;
          if (offset < -Math.floor(values.length / 2)) offset += values.length;
          if (offset > Math.floor(values.length / 2)) offset -= values.length;

          const isActive = offset === 0;
          const isVisible = Math.abs(offset) <= 1 || values.length <= 3;

          const zIndex = isActive ? 40 : 20;
          const scale = isActive ? 1.05 : 0.82;
          const opacity = isVisible ? 1 : 0;
          const translateX = offset * 115; 

          if (!isVisible && values.length > 3) return null;

          return (
            <div
              key={idx}
              className={`absolute transition-all duration-700 rounded-[1.5rem] overflow-hidden shadow-xl
                ${isActive ? 'shadow-[0_20px_40px_rgba(0,111,246,0.3)] ring-1 ring-blue-100/50' : 'shadow-md'}
              `}
              style={{
                width: '320px',
                height: '320px',
                zIndex: zIndex,
                transform: `translateX(${translateX}%) scale(${scale})`,
                opacity: opacity,
              }}
              onClick={() => setCurrentIndex(idx)}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
                style={{ backgroundImage: `url('${val.image}')` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 z-10 text-left">
                <p className={`  text-white font-bold leading-tight tracking-tight drop-shadow-xl transition-all duration-500 ${isActive ? 'text-[20px]' : 'text-[16px] opacity-70 truncate'}`}>
                  {val.title}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---

export const AllServicesTab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabIdType>(TabId.DataEngineering);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const brandColor = "#006FF6";
  const activeContent = TAB_CONTENT[activeTab];
  const animationDuration = 40;

  // Layout switcher: DE and AI tabs use the 'Content Left | Image+Content Right' layout.
  // Other tabs use 'Content Left | Image Right' layout.
  const SPECIAL_LAYOUT_TABS: TabIdType[] = [TabId.DataEngineering, TabId.AI];

  const checkScroll = () => {
    if (tabsRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabsRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scrollTabs = (direction: 'left' | 'right') => {
    if (tabsRef.current) {
      const scrollAmount = 300;
      tabsRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="w-full bg-white min-h-screen flex flex-col font-sans overflow-x-hidden">
      <nav className="relative border-b border-gray-100 px-4 md:px-12 py-2 bg-white z-20 shadow-sm sticky top-0">
        <div className="max-w-[1400px] mx-auto relative flex items-center h-14">
          
          {showLeftArrow && (
            <button 
              onClick={() => scrollTabs('left')}
              className="absolute left-[-35px] z-10 w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-[#006FF6] hover:border-[#006FF6] transition-all shadow-sm"
            >
              <i className="fa-solid fa-chevron-left text-[10px]"></i>
            </button>
          )}

          <div 
            ref={tabsRef}
            onScroll={checkScroll}
            className="flex overflow-x-auto no-scrollbar scroll-smooth space-x-10 items-center h-full"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap h-full px-1 flex items-center text-[17px] font-semibold transition-all relative outline-none tracking-tight ${
                  activeTab === tab.id 
                    ? 'text-[#006FF6]' 
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div 
                    className="absolute bottom-0 left-0 w-full h-[3px] rounded-t-full"
                    style={{ backgroundColor: brandColor }}
                  ></div>
                )}
              </button>
            ))}
          </div>

          {showRightArrow && (
            <button 
              onClick={() => scrollTabs('right')}
              className="absolute right-[-35px] z-10 w-8 h-8 rounded-full border border-[#006FF6] bg-white flex items-center justify-center text-[#006FF6] hover:bg-blue-50 transition-all shadow-sm"
            >
              <i className="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
          )}
        </div>
      </nav>

      <main className="w-full flex flex-col items-center justify-center p-3 md:p-6 lg:px-10 lg:py-10 relative bg-slate-900 min-h-[500px]">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div 
            key={activeTab}
            className="w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out scale-100"
            style={{ 
              backgroundImage: `url('${activeContent.bgImage}')`,
              backgroundAttachment: 'fixed'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900/85 to-transparent backdrop-blur-[1px]"></div>
        </div>

        <div className="max-w-[1100px] w-full z-10 transition-all duration-500">
          {SPECIAL_LAYOUT_TABS.includes(activeTab) ? (
            // LAYOUT for DE and AI: Content Left | SVG + Detailed Content Right
            <div className="glass-card rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl bg-white/5 relative min-h-[500px] p-10 md:p-14 lg:p-16 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-x-12 lg:gap-x-16 items-start animate-slideUp">
              
              {/* Left Side: Title + Main Description */}
              <div className="z-10 flex flex-col">
                <h2 className="text-3xl lg:text-5xl font-black leading-[1.05] mb-6 text-white drop-shadow-2xl tracking-tighter">
                  {activeContent.title}
                </h2>
                <p className="text-lg lg:text-xl text-white/80 font-medium leading-relaxed max-w-lg">
                  {activeContent.description}
                </p>
              </div>

              {/* Right Side: Visual + Detailed Content underneath it */}
              <div className="z-10 flex flex-col items-center md:items-end w-full h-full justify-between">
                 <div className="w-full flex justify-center md:justify-end mb-6">
                    <ServiceVisual tabId={activeTab} />
                 </div>
                 
                 <div className="max-w-xl text-center md:text-right">
                    <div className="inline-flex items-center space-x-2 text-blue-300 mb-3 justify-center md:justify-end">
                      <span className="text-sm font-black uppercase tracking-[0.2em]">{activeContent.detailedTitle}</span>
                      <span className="h-[1.5px] w-8 bg-blue-500"></span>
                    </div>
                    <p className="text-xl lg:text-2xl text-white font-bold leading-snug tracking-tight">
                      {activeContent.detailedText}
                    </p>
                 </div>
              </div>
            </div>
          ) : (
            // LAYOUT for OTHER TABS: All Content Left | SVG Right
            <div className="glass-card rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl bg-white/5 relative min-h-[500px] p-10  grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-x-12 lg:gap-x-16 items-center animate-slideUp">
              
              {/* Left Side: All Text Content */}
              <div className="z-10 flex flex-col">
                <h2 className="text-3xl lg:text-5xl font-black leading-[1.05] mb-4 text-white drop-shadow-2xl tracking-tighter">
                  {activeContent.title}
                </h2>
                <p className="text-lg text-white/80 font-medium leading-relaxed max-w-xl mb-8">
                  {activeContent.description}
                </p>
{/*                 
                <div className="bg-white/10 rounded-2xl p-6 border border-white/10 backdrop-blur-md mb-8">
                  <div className="inline-flex items-center space-x-2 text-blue-300 mb-2">
                    <span className="text-xs font-black uppercase tracking-[0.2em]">{activeContent.detailedTitle}</span>
                  </div>
                  <p className="text-lg text-white font-bold leading-snug tracking-tight">
                    {activeContent.detailedText}
                  </p>
                </div> */}
{/* 
                <div className="flex items-center">
                  <button className="px-8 py-3.5 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-500 transition-all shadow-2xl shadow-blue-500/20 flex items-center gap-3 group">
                    Learn More
                    <i className="fa-solid fa-chevron-right text-[10px] group-hover:translate-x-1 transition-transform"></i>
                  </button>
                </div> */}
              </div>

              {/* Right Side: Just the SVG visual */}
              <div className="z-10 flex items-center justify-center md:justify-end">
                <ServiceVisual tabId={activeTab} />
              </div>
            </div>
          )}
        </div>
      </main>

      {activeTab === TabId.Platform && (
        <React.Fragment key="platform-sections">
          {activeContent.serviceCoverage && (
            <ServiceCoverageSection items={activeContent.serviceCoverage} key={`${activeTab}-coverage`} />
          )}
          <WhatYouGetSection key={`${activeTab}-what-you-get`} />
        </React.Fragment>
      )}

      {activeContent.technologies && activeContent.technologies.length > 0 && (
        <section className="bg-white border-b border-gray-100 py-10 md:py-12 px-4 md:px-12 relative overflow-hidden" key={`${activeTab}-tech`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50/20 via-transparent to-transparent pointer-events-none"></div>
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16 relative z-10">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-1.5 h-10 bg-[#006FF6] rounded-full mr-6 hidden md:block"></div>
              <div>
                <h4 className="text-slate-900 text-3xl font-extrabold tracking-tight">Technologies</h4>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Our Integrated Stack</p>
              </div>
            </div>
            <div className="flex-1 relative h-24 flex items-center">
              <div className="overflow-hidden w-full">
                <div className="flex animate-marquee whitespace-nowrap gap-20 items-center py-4">
                  {[...activeContent.technologies, ...activeContent.technologies].map((tech, idx) => (
                



<div key={idx} className="flex flex-col items-center group cursor-default">
  <div className="relative mb-2 w-12 h-12 flex items-center justify-center">
    <img 
      src={tech.icon} 
      className="w-12 h-12 object-contain transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1"
      alt={tech.label}
    />
  </div>
  <span className="text-[14px] font-bold text-slate-500 uppercase tracking-tight group-hover:text-slate-900 transition-colors">
    {tech.label}
  </span>
</div>

                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeContent.deliverables && activeContent.deliverables.length > 0 && (
        <section className="bg-slate-50 py-12 px-4 md:px-12 relative overflow-hidden" key={`${activeTab}-deliver`}>
          <div className="max-w-4xl mx-auto text-center relative mb-10 z-10">
            <h3 className="inline-block bg-slate-50 px-8 text-4xl md:text-5xl font-light text-slate-900 tracking-tight">
              What We <span className="text-blue-600 font-bold">Deliver</span>
            </h3>
          </div>

          <div className="max-w-[1200px] mx-auto relative min-h-[500px] flex items-center justify-center z-10">
            <div className="hidden lg:block absolute w-full h-full">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[820px] max-h-[400px] border border-blue-200 border-dashed rounded-[4rem] pointer-events-none z-0"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-28 h-28 bg-blue-600 shadow-2xl flex flex-col items-center justify-center text-white text-2xl rounded-[2rem] border-[6px] ">
                <i className="fa-solid fa-flask-vial animate-bounce-slow"></i>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[820px] max-h-[400px]">
                {activeContent.deliverables.map((item, index) => {
                  const delay = -(index * (animationDuration / Math.max(1, activeContent.deliverables.length)));
                  return (
                    <div 
                      key={index}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 animate-clockwise"
                      style={{ 
                        animationDuration: `${animationDuration}s`,
                        animationDelay: `${delay}s`,
                        opacity: 0
                      }}
                    >
                      <DeliveryCard item={item} />
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="lg:hidden w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeContent.deliverables.map((item, index) => (
                <div key={index} className="flex justify-center">
                  <DeliveryCard item={item} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeContent.businessValues && activeContent.businessValues.length > 0 && (
        <section className="bg-white py-10 px-4 md:px-12 relative overflow-hidden" key={`${activeTab}-value`}>
        <div className="max-w-4xl mx-auto text-center relative mb-10 z-10">
            <h3 className="inline-block  px-8 text-4xl md:text-5xl font-light text-slate-900 tracking-tight">
              Business <span className="text-blue-600 font-bold">Value</span>
            </h3>
          </div>

          <div className="max-w-[1200px] mx-auto relative px-4 h-[380px]">
            <BusinessValueSlider values={activeContent.businessValues} />
          </div>
        </section>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .animate-slideUp { animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        
        @keyframes drawRoad {
          from { width: 0; }
          to { width: 100%; }
        }
        .animate-drawRoad {
          animation: drawRoad 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        @keyframes milestonePop {
          0% { opacity: 0; transform: scale(0.8) translateY(20px); }
          70% { opacity: 1; transform: scale(1.05) translateY(-5px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-milestonePop {
          animation: milestonePop 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .glass-card { background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.04) 100%); }
        .animate-marquee { display: flex; width: max-content; animation: marquee 35s linear infinite; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes bounce-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
        @keyframes pulse-slow { 0%, 100% { opacity: 1; } 50% { opacity: 0.8; } }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
        @keyframes float { 0%, 100% { transform: translateY(0) rotate(var(--tw-rotate)); } 50% { transform: translateY(-5px) rotate(var(--tw-rotate)); } }
        .animate-float { animation: float 6s ease-in-out infinite; }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 10s linear infinite; }
        @keyframes clockwisePath {
          0% { top: 0%; left: 0%; opacity: 1; }
          12.5% { top: 0%; left: 50%; opacity: 1; }
          25% { top: 0%; left: 100%; opacity: 1; }
          37.5% { top: 50%; left: 100%; opacity: 1; }
          50% { top: 100%; left: 100%; opacity: 1; }
          62.5% { top: 100%; left: 50%; opacity: 1; }
          75% { top: 100%; left: 0%; opacity: 1; }
          87.5% { top: 50%; left: 0%; opacity: 1; }
          100% { top: 0%; left: 0%; opacity: 1; }
        }
        .animate-clockwise {
          animation-name: clockwisePath;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      ` }} />
    </div>
  );
};
