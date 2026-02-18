
import React, { useState } from 'react';
import { 
  Settings, 
  MapPin, 
  Mail, 
  Phone, 
  Briefcase, 
  MessageSquare, 
  ChevronDown, 
  Send,
  Building,
  CheckCircle2,
  Loader2
} from 'lucide-react';

interface LocationCardProps {
  title: string;
  address: string;
  mapSrc: string;
}

const LocationCard: React.FC<LocationCardProps> = ({ title, address, mapSrc }) => (
  <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow group">
    <div className="relative h-40 overflow-hidden bg-gray-100">
      <iframe 
        src={mapSrc}
        className="w-full h-full border-0 grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={title}
      />
    </div>
    <div className="p-4 flex flex-col gap-1">
      <div className="flex items-center gap-2 text-[#0061E0] font-semibold text-sm">
        <Building size={14} className="opacity-80" />
        {title}
      </div>
      <p className="text-gray-500 text-[11px] leading-relaxed whitespace-pre-line font-medium">
        {address}
      </p>
    </div>
  </div>
);

export const NewContact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobileCountry: '+91',
    mobileNumber: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate a network request delay (no API key required)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    // Reset state after a delay
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        mobileCountry: '+91',
        mobileNumber: '',
        service: '',
        message: ''
      });
    }, 8000);
  };

  const inputClasses = "w-full bg-white border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0061E0]/20 focus:border-[#0061E0] outline-none transition-all text-sm text-gray-900 shadow-sm placeholder:text-gray-400 font-medium";

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
            <div className="pt-28 max-w-6xl w-full flex flex-col lg:flex-row gap-12 items-start justify-center p-4">
      
      {/* Left Column - Information & Locations */}
      <div className="w-full lg:w-1/2 flex flex-col gap-8">
        <div className="flex items-center gap-2 text-[#0061E0] font-bold text-sm tracking-wide uppercase">
          <Settings size={20} className="animate-spin-slow" />
          Contact Us
        </div>

        <h1 className="text-4xl md:text-4xl font-extrabold text-[#1A1A1A] leading-tight">
          Every successful project <br /> starts with a <span className="text-[#0061E0]">‘hello’</span>.
        </h1>

        <div className="flex items-center gap-3 text-[#0061E0] font-bold text-xl">
          <MapPin size={24} fill="currentColor" fillOpacity={0.1} />
          Let’s Connect & Grow
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
          <LocationCard 
            title="New Jersey"
            mapSrc="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3035.246320519204!2d-74.65172152478088!3d40.46981535240794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3eabeb79e3291%3A0x6f507647b249dd9e!2sFipsar%20Inc.!5e0!3m2!1sen!2sin!4v1771406751787!5m2!1sen!2sin"
            address={`170 Township Line Road,\nSuite B2A Hillsborough, NJ - 08844`}
          />
          <LocationCard 
            title="Chennai"
            mapSrc="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.701288720052!2d80.2183012!3d12.9909476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526762f59b4ed3%3A0xf98cf0dae3719e90!2sFIPSAR%20SOLUTIONS!5e0!3m2!1sen!2sin!4v1771406559798!5m2!1sen!2sin"
            address={`Shankaran Avenue 65/8, Radhakrishnan Street,\nVelachery, Chennai - 600042`}
          />
        </div>
      </div>

      {/* Right Column - Form */}
      <div className="w-full lg:w-[480px] bg-white rounded-2xl shadow-xl overflow-hidden relative border border-gray-100 min-h-[600px] flex flex-col">
        {/* Background Patterns - Now defined in the internal style tag */}
        <div className="absolute inset-0 chevron-pattern pointer-events-none z-0" />
        <div className="absolute inset-0 form-pattern opacity-40 pointer-events-none z-0" />
        
        <form onSubmit={handleSubmit} className="relative z-10 p-8 flex flex-col gap-6 flex-1">
          {submitted ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-300">
              <div className="bg-green-100 text-green-600 p-4 rounded-full mb-4">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Message Received!</h3>
              <p className="text-gray-500 mt-2">Thank you for reaching out, {formData.name}. We will get back to you shortly.</p>
              
              <button 
                type="button" 
                onClick={() => setSubmitted(false)}
                className="mt-6 text-[#0061E0] font-semibold text-sm hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
              {/* Name Field */}
              <div className="flex flex-col gap-2">
                <label className="text-[#0061E0] font-bold text-[13px] tracking-wide uppercase">
                  Name :
                </label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={inputClasses}
                  placeholder="Enter your name"
                />
              </div>

              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label className="text-[#0061E0] font-bold text-[13px] tracking-wide uppercase">
                  Business E - Mail :
                </label>
                <div className="relative">
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className={inputClasses}
                    placeholder="name@gmail.com"
                  />
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                </div>
              </div>

              {/* Mobile Field */}
              <div className="flex flex-col gap-2">
                <label className="text-[#0061E0] font-bold text-[13px] tracking-wide uppercase">
                  Mobile :
                </label>
                <div className="flex gap-2">
                  <div className="relative w-28 shrink-0">
                    <select 
                      value={formData.mobileCountry}
                      onChange={(e) => setFormData({...formData, mobileCountry: e.target.value})}
                      className={`${inputClasses} appearance-none pr-8 cursor-pointer`}
                    >
                      <option value="+91">+91</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                      <option value="+971">+971</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0061E0] pointer-events-none" size={16} />
                  </div>
                  <input 
                    required
                    type="tel" 
                    value={formData.mobileNumber}
                    onChange={(e) => setFormData({...formData, mobileNumber: e.target.value})}
                    className={inputClasses}
                    placeholder="Mobile Number"
                  />
                </div>
              </div>

              {/* Services Field */}
              <div className="flex flex-col gap-2">
                <label className="text-[#0061E0] font-bold text-[13px] tracking-wide uppercase">
                  Services Interested In :
                </label>
                <div className="relative">
                  <select 
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className={`${inputClasses} appearance-none pr-8 cursor-pointer`}
                  >
                    <option value="" disabled>Select a service</option>
                    <option value="web">Web Development</option>
                    <option value="app">Mobile App Design</option>
                    <option value="marketing">Digital Marketing</option>
                    <option value="cloud">Cloud Solutions</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0061E0] pointer-events-none" size={16} />
                </div>
              </div>

              {/* Message Field */}
              <div className="flex flex-col gap-2">
                <label className="text-[#0061E0] font-bold text-[13px] tracking-wide uppercase">
                  Message :
                </label>
                <textarea 
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className={`${inputClasses} resize-none h-32`}
                  placeholder="How can we help you?"
                />
              </div>

              {/* Submit Button */}
              <div className="mt-4 flex justify-center">
                <button 
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full md:w-3/4 bg-[#0061E0] text-white font-bold py-3.5 rounded-lg flex items-center justify-center gap-3 hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-200 disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      Submit
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </form>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        /* SELF-CONTAINED PATTERNS */
        .form-pattern {
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b82f6' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4v-2H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .chevron-pattern {
          background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40 L40 0 L40 40 Z' fill='%233b82f6' fill-opacity='0.03'/%3E%3C/svg%3E");
        }
        
        /* Ensure input text is always dark and legible */
        input, select, textarea {
          color: #111827 !important; /* text-gray-900 */
        }
        
        /* Improve placeholder visibility */
        ::placeholder {
          color: #9ca3af !important; /* text-gray-400 */
          opacity: 1;
        }
      `}} />
    </div>
    </div>

  );
};
