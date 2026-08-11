import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

// Custom inline SVG icons to prevent Lucide exports issues
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const { email, phone, socialLinks } = portfolioData.personalInfo;

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email format is invalid";
    }
    
    if (!formData.message.trim()) {
      tempErrors.message = "Message cannot be empty";
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        
        // Open local mail client with pre-filled content
        const subject = encodeURIComponent(`Collaboration Inquiry from ${formData.name}`);
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        
        // Reset form
        setFormData({ name: '', email: '', message: '' });
        
        setTimeout(() => setSubmitSuccess(false), 5000);
      }, 1000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="relative py-20 bg-[#faf9f6] text-slate-800 border-t border-[#e2e0d7] engineering-grid">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <span className="font-mono text-xs font-bold text-brand-orange tracking-widest">
            09 / CONTACT
          </span>
          <div className="h-[1px] w-12 bg-brand-orange mt-2" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Left Column: Technical Contact spec list */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
                Let's build something useful.
              </h2>
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-sans">
                Interested in embedded systems, IoT, sensor technology or software development? Let's connect.
              </p>
            </div>

            {/* Spec Contact inventory sheet */}
            <div className="border border-[#e2e0d7] rounded-sm bg-[#fcfbfa] p-5 font-mono text-[11px] space-y-4">
              <div className="border-b border-[#cbd5e1] pb-2 text-[9px] font-bold text-slate-400">
                DIRECTORY_LEADS
              </div>
              
              <div>
                <span className="text-[8px] text-slate-400 font-bold block uppercase">PHONE_NO</span>
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="font-bold text-slate-800 hover:text-brand-orange transition-colors">
                  {phone}
                </a>
              </div>

              <div>
                <span className="text-[8px] text-slate-400 font-bold block uppercase">EMAIL_ADDR</span>
                <a href={`mailto:${email}`} className="font-bold text-slate-800 hover:text-brand-orange transition-colors block truncate">
                  {email}
                </a>
              </div>

              {/* Portal Connections */}
              <div className="pt-2 space-y-2 border-t border-[#e2e0d7]/70">
                <span className="text-[8px] text-slate-400 font-bold block uppercase">PORTAL_LINKS</span>
                <div className="flex flex-col space-y-2 text-[10px]">
                  <a 
                    href={`https://linkedin.com/in/${socialLinks.linkedin}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-slate-600 hover:text-brand-orange transition-colors"
                  >
                    <span className="flex items-center space-x-1.5"><LinkedinIcon className="h-3.5 w-3.5" /> <span>LINKEDIN</span></span>
                    <span>➔</span>
                  </a>
                  <a 
                    href={`https://github.com/${socialLinks.github}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-slate-600 hover:text-brand-orange transition-colors"
                  >
                    <span className="flex items-center space-x-1.5"><GithubIcon className="h-3.5 w-3.5" /> <span>GITHUB</span></span>
                    <span>➔</span>
                  </a>
                  <a 
                    href={`https://skillrack.com/profile/${socialLinks.skillrack}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-slate-600 hover:text-brand-orange transition-colors"
                  >
                    <span className="flex items-center space-x-1.5"><span className="font-bold">&gt;_</span> <span>SKILLRACK</span></span>
                    <span>➔</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Minimal Technical Form */}
          <div className="lg:col-span-7">
            <div className="instrument-panel p-6 sm:p-8 rounded-sm h-full bg-[#fcfbfa]">
              
              {/* Screws */}
              <div className="absolute top-2 left-2 w-1 h-1 rounded-full border border-slate-300 bg-slate-100" />
              <div className="absolute top-2 right-2 w-1 h-1 rounded-full border border-slate-300 bg-slate-100" />

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {submitSuccess && (
                  <div className="p-4 bg-amber-50 border border-brand-orange/20 text-brand-orange rounded-sm flex items-center space-x-3 text-xs sm:text-sm">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <span>Fields validated. Launching default mail client to transmit telemetry data.</span>
                  </div>
                )}

                {/* Name Input */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-[9px] font-mono font-bold text-slate-450 block uppercase">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="G. Dhanesh"
                    className={`w-full bg-[#faf9f6] border rounded-sm px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors ${
                      errors.name ? 'border-red-500/60' : 'border-[#cbd5e1]'
                    }`}
                  />
                  {errors.name && (
                    <div className="flex items-center space-x-1 text-red-650 text-[9px] font-mono mt-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.name}</span>
                    </div>
                  )}
                </div>

                {/* Email Input */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-[9px] font-mono font-bold text-slate-455 block uppercase">
                    Your Email
                  </label>
                  <input
                    type="text"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className={`w-full bg-[#faf9f6] border rounded-sm px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors ${
                      errors.email ? 'border-red-500/60' : 'border-[#cbd5e1]'
                    }`}
                  />
                  {errors.email && (
                    <div className="flex items-center space-x-1 text-red-655 text-[9px] font-mono mt-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>

                {/* Message Input */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-[9px] font-mono font-bold text-slate-455 block uppercase">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe collaboration or system ideas..."
                    className={`w-full bg-[#faf9f6] border rounded-sm px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors resize-none ${
                      errors.message ? 'border-red-500/60' : 'border-[#cbd5e1]'
                    }`}
                  />
                  {errors.message && (
                    <div className="flex items-center space-x-1 text-red-655 text-[9px] font-mono mt-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.message}</span>
                    </div>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-brand-orange hover:bg-brand-orange-light text-white font-mono text-xs font-bold tracking-widest disabled:bg-slate-300 disabled:text-slate-550 transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-[0_4px_10px_rgba(217,119,6,0.15)]"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
                      <span>TRANSMITTING...</span>
                    </>
                  ) : (
                    <>
                      <span>SEND TELEMETRY MESSAGE</span>
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
