"use client";

import React, { useState } from 'react';

// Data mapping for States & Cities
const indiaLocations: Record<string, string[]> = {
  karnataka: ["Bangalore", "Mangalore", "Mysore", "Hubli", "Belgaum", "Manipal"],
  maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
  delhi: ["New Delhi", "Noida", "Gurgaon"],
  kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kannur"],
  tamilnadu: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
  other: ["Other City"]
};

export default function BookNow() {
  const [selectedState, setSelectedState] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-surface flex flex-col md:flex-row font-body md:overflow-hidden">
      
      {/* LEFT SIDE: Visuals & Value Proposition */}
      <section className="relative flex-1 flex flex-col p-8 md:p-12 lg:p-16 text-white min-h-[45vh] md:min-h-screen justify-center">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0 bg-black">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1600" 
            alt="University Campus" 
            className="w-full h-full object-cover opacity-60"
          />
          {/* Brand-tinted gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#001d36]/95 via-[#184975]/85 to-transparent mix-blend-multiply" />
        </div>

        {/* Absolute Back Button */}
        <a href="/" className="absolute top-6 left-6 md:top-10 md:left-10 z-20 inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors cursor-pointer group font-medium">
          <span className="material-symbols-outlined text-xl group-hover:-translate-x-1 transition-transform">arrow_back</span>
          Back to Home
        </a>
        
        {/* Content Centered - explicitly tightened layout to fit in viewport */}
        <div className="relative z-10 w-full max-w-xl animate-fade-up mt-12 md:mt-0">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-[54px] font-extrabold leading-[1.1] tracking-tight mb-6 text-white drop-shadow-lg">
            Confused After +2? Secure the Right College Seat Before It’s Gone.
          </h1>
          
          <p className="text-lg md:text-xl text-[#e7eefe] leading-relaxed mb-8 w-full max-w-lg font-light drop-shadow">
            Personalized career counselling for students across India — helping you secure admissions in top colleges across Mangalore, Bangalore & beyond.
          </p>

          <ul className="space-y-4">
            {[
              "Clear direction for your career path",
              "Get placed in top colleges in Mangalore & Bangalore",
              "Limited seats for 2026–27 batch"
            ].map((bullet, i) => (
              <li key={i} className="flex items-start gap-4 bg-black/20 backdrop-blur-sm p-3 md:p-4 rounded-xl border border-white/10 w-full sm:w-max sm:pr-8">
                <div className="mt-0.5 w-6 h-6 rounded-full bg-[#8BBB48]/20 flex items-center justify-center shrink-0 border border-[#8BBB48]/50">
                  <span className="material-symbols-outlined text-[14px] text-[#8BBB48] filled">check</span>
                </div>
                <span className="text-white font-medium text-base leading-snug drop-shadow-md">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* RIGHT SIDE: The Form */}
      <section className="flex-1 bg-surface-bright flex items-center justify-center p-6 md:p-8 lg:p-12 relative md:h-screen md:overflow-y-auto w-full">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(53,97,142,0.15)] border border-outline-variant/30 overflow-hidden animate-fade-in delay-200 my-auto shrink-0">
          
          {/* Header */}
          <div className="bg-[#35618E] p-6 lg:p-8 text-center text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3" />
            <h2 className="font-headline text-2xl lg:text-3xl font-bold relative z-10 transition-all">
              {isSubmitted ? "Request Received" : "Book Your Free Career Consultation"}
            </h2>
            <p className="text-[#a0cafd] text-sm mt-2 relative z-10 transition-all">
              {isSubmitted ? "Thank you for taking the first step." : "Fill out the form below. We'll be in touch within 24 hours."}
            </p>
          </div>

          {/* Form or Success State */}
          {isSubmitted ? (
            <div className="p-12 text-center flex flex-col items-center justify-center animate-fade-in space-y-4">
              <div className="w-20 h-20 bg-[#8BBB48]/20 rounded-full flex items-center justify-center mb-2">
                 <span className="material-symbols-outlined text-[#8BBB48] text-4xl filled">check_circle</span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-on-surface">Successfully Submitted.</h3>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                Your consultation request has been successfully submitted. Our expert counsellor will reach out to you soon.
              </p>
              <a href="/" className="mt-8 inline-block text-[#35618E] font-bold hover:underline">
                Return to Homepage
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 lg:p-8 space-y-5 lg:space-y-6 animate-fade-in">
            
            {/* Split Fields */}
            <div className="space-y-1">
              <label htmlFor="name" className="text-xs font-bold text-on-surface-variant uppercase tracking-wider ml-1">Full Name *</label>
              <input 
                id="name"
                type="text" 
                placeholder="John Doe"
                required
                className="w-full p-3.5 lg:p-4 rounded-xl border border-outline-variant/40 bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#35618E] focus:border-[#35618E] transition-all placeholder:text-on-surface-variant/40"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="email" className="text-xs font-bold text-on-surface-variant uppercase tracking-wider ml-1">Email Address *</label>
              <input 
                id="email"
                type="email" 
                placeholder="john@example.com"
                required
                className="w-full p-3.5 lg:p-4 rounded-xl border border-outline-variant/40 bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#35618E] focus:border-[#35618E] transition-all placeholder:text-on-surface-variant/40"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="mobile" className="text-xs font-bold text-on-surface-variant uppercase tracking-wider ml-1">Mobile Number *</label>
              <div className="flex border border-outline-variant/40 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#35618E] focus-within:border-[#35618E] transition-all bg-surface focus-within:bg-white">
                <div className="px-4 py-3.5 lg:py-4 bg-surface-container-low border-r border-outline-variant/40 text-on-surface-variant font-medium select-none flex items-center gap-2">
                  <span>🇮🇳</span> +91
                </div>
                <input 
                  id="mobile"
                  type="tel" 
                  pattern="[0-9]{10}"
                  placeholder="98765 43210"
                  required
                  className="w-full p-3.5 lg:p-4 bg-transparent outline-none placeholder:text-on-surface-variant/40"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1 relative">
                <label htmlFor="state" className="text-xs font-bold text-on-surface-variant uppercase tracking-wider ml-1">State *</label>
                <div className="relative">
                  <select 
                    id="state"
                    required
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full p-3.5 lg:p-4 rounded-xl border border-outline-variant/40 bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#35618E] focus:border-[#35618E] transition-all appearance-none cursor-pointer text-sm lg:text-base"
                  >
                    <option value="" disabled>Select State</option>
                    <option value="karnataka">Karnataka</option>
                    <option value="maharashtra">Maharashtra</option>
                    <option value="delhi">Delhi / NCR</option>
                    <option value="kerala">Kerala</option>
                    <option value="tamilnadu">Tamil Nadu</option>
                    <option value="other">Other</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
                </div>
              </div>

              <div className="space-y-1 relative">
                <label htmlFor="city" className="text-xs font-bold text-on-surface-variant uppercase tracking-wider ml-1">City *</label>
                <div className="relative">
                  <select 
                    id="city"
                    required
                    defaultValue=""
                    disabled={!selectedState}
                    className="w-full p-3.5 lg:p-4 rounded-xl border border-outline-variant/40 bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#35618E] focus:border-[#35618E] disabled:opacity-50 disabled:bg-surface-variant transition-all appearance-none cursor-pointer text-sm lg:text-base"
                  >
                    <option value="" disabled>Select City</option>
                    {selectedState && indiaLocations[selectedState]?.map(city => (
                      <option key={city} value={city.toLowerCase()}>{city}</option>
                    ))}
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
                </div>
              </div>
            </div>

            {/* Checkbox */}
            <label className="flex items-start gap-3 pt-2 cursor-pointer group">
              <div className="relative flex items-center justify-center shrink-0 w-5 h-5 mt-0.5">
                <input 
                  type="checkbox" 
                  required
                  className="peer appearance-none w-5 h-5 border-2 border-outline-variant rounded bg-white checked:bg-[#8BBB48] checked:border-[#8BBB48] transition-colors cursor-pointer"
                />
                <span className="material-symbols-outlined text-white text-[16px] absolute pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
              </div>
              <span className="text-sm text-on-surface-variant font-medium leading-relaxed group-hover:text-on-surface transition-colors">
                I agree to the <a href="#" className="text-[#35618E] hover:underline">Terms of Service</a> & <a href="#" className="text-[#35618E] hover:underline">Privacy Policy</a>
              </span>
            </label>

            {/* CTA */}
            <div className="pt-2">
              <button 
                type="submit"
                className="w-full bg-[#8BBB48] hover:bg-[#7aa63c] text-white font-bold text-lg p-4 lg:p-5 rounded-xl shadow-[0_10px_30px_-10px_rgba(139,187,72,0.6)] hover:shadow-[0_15px_35px_-10px_rgba(139,187,72,0.8)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
              >
                Secure My Seat Now
                <span className="material-symbols-outlined font-bold group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
            
            <p className="text-center text-xs text-on-surface-variant flex items-center justify-center gap-1.5 mt-2 opacity-80">
              <span className="material-symbols-outlined text-[14px]">lock</span>
              Your information is 100% secure.
            </p>

          </form>
          )}
        </div>
      </section>

    </main>
  );
}
