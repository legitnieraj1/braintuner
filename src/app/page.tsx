import ProcessAnimation from "@/components/ProcessAnimation";
import InstagramCarousel from "@/components/InstagramCarousel";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingSection from "@/components/PricingSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
      {/* Hero Section */}
      <section className="pt-32 pb-24 md:pt-48 md:pb-32 px-6 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container/30 text-on-secondary-container rounded-full text-xs font-bold uppercase tracking-wider">
              <span
                className="material-symbols-outlined text-sm filled"
              >
                verified
              </span>
              Career Consulting for Architects
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] tracking-tight">
              Confused After +2? <br />
              Get Clear Career Direction
            </h1>
            <p className="text-on-surface-variant text-lg md:text-xl max-w-2xl leading-relaxed">
              Navigate the complexity of architectural education with precision. We
              help students find their unique path through expert psychological
              tuning and industry insight.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="/book-now" className="bg-secondary text-on-secondary px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-lg shadow-secondary/20">
                Book Consultation
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
              <a href="#process" className="bg-surface-container-highest/50 text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-high active:scale-95 transition-all">
                Learn More
              </a>
            </div>
            <div className="flex items-center gap-6 pt-6 animate-fade-in delay-200">
              <div className="flex -space-x-3">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100"
                  className="w-12 h-12 rounded-full border-4 border-surface object-cover"
                  alt="Student portrait"
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100"
                  className="w-12 h-12 rounded-full border-4 border-surface object-cover"
                  alt="Student portrait"
                />
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100"
                  className="w-12 h-12 rounded-full border-4 border-surface object-cover"
                  alt="Student portrait"
                />
              </div>
              <div className="text-on-surface-variant font-medium">
                <span className="text-primary font-bold">5000+ Students</span>{" "}
                guided globally
              </div>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg animate-fade-up delay-300">
            <div className="relative rounded-xl overflow-hidden shadow-[0_20px_50px_-10px_rgba(24,73,117,0.2)]">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
                className="w-full aspect-square object-cover"
                alt="Modern workspace"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Point Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-white to-[#F5F7FA] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-up">
            <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-[#35618E] mb-6 tracking-tight">
              Feeling Lost After +2? You’re Not Alone.
            </h2>
            <p className="text-[#1A1A1A]/80 text-lg md:text-xl leading-relaxed font-light">
              Most students struggle at this stage — the pressure, confusion, and fear of making the wrong choice can feel overwhelming.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            
            {/* Card 1 */}
            <div className="bg-white p-10 rounded-[16px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(53,97,142,0.12)] hover:-translate-y-2 transition-all duration-500 group flex flex-col items-center text-center animate-fade-up border border-transparent hover:border-[#8BBB48]/30">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#8BBB48]/20 to-[#35618E]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-[32px] text-[#35618E] group-hover:text-[#8BBB48] transition-colors duration-300">
                  help
                </span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#35618E] mb-4 group-hover:text-[#1A1A1A] transition-colors">
                Too Many Options
              </h3>
              <p className="text-[#1A1A1A]/70 leading-relaxed">
                Endless courses, conflicting advice, and pressure from everyone — it’s easy to feel stuck and unsure what to choose.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-10 rounded-[16px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(53,97,142,0.12)] hover:-translate-y-2 transition-all duration-500 group flex flex-col items-center text-center animate-fade-up border border-transparent hover:border-[#8BBB48]/30" style={{ animationDelay: '150ms' }}>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#8BBB48]/20 to-[#35618E]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-[32px] text-[#35618E] group-hover:text-[#8BBB48] transition-colors duration-300">
                  warning
                </span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#35618E] mb-4 group-hover:text-[#1A1A1A] transition-colors">
                Fear of Making the Wrong Choice
              </h3>
              <p className="text-[#1A1A1A]/70 leading-relaxed">
                One wrong decision can cost years of time, money, and opportunities — and that fear holds you back.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-10 rounded-[16px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(53,97,142,0.12)] hover:-translate-y-2 transition-all duration-500 group flex flex-col items-center text-center animate-fade-up border border-transparent hover:border-[#8BBB48]/30" style={{ animationDelay: '300ms' }}>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#8BBB48]/20 to-[#35618E]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-[32px] text-[#35618E] group-hover:text-[#8BBB48] transition-colors duration-300">
                  visibility_off
                </span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#35618E] mb-4 group-hover:text-[#1A1A1A] transition-colors">
                No Clear Direction
              </h3>
              <p className="text-[#1A1A1A]/70 leading-relaxed">
                Schools don’t teach real career paths. Without guidance, you’re left guessing your future.
              </p>
            </div>

          </div>

          {/* CTA Bottom block */}
          <div className="text-center animate-fade-up flex flex-col items-center" style={{ animationDelay: '450ms' }}>
            <p className="text-[#1A1A1A] font-bold text-xl mb-6">
              Don’t stay stuck. Get clarity today.
            </p>
            <a 
              href="/book-now" 
              className="inline-flex items-center gap-2 bg-[#8BBB48] text-white px-8 py-4 rounded-xl font-bold shadow-[0_10px_30px_-5px_rgba(139,187,72,0.4)] hover:shadow-[0_20px_40px_-10px_rgba(139,187,72,0.6)] hover:bg-[#7aa63c] hover:-translate-y-1 transition-all duration-300 text-lg group"
            >
              Book Free Consultation
              <span className="material-symbols-outlined text-[20px] transition-transform group-hover:translate-x-1">arrow_forward</span>
            </a>
          </div>
          
        </div>
      </section>

      {/* How It Works Section (Animated) */}
      <ProcessAnimation />

      {/* Instagram Community Section */}
      <InstagramCarousel />


      {/* Social Proof / Testimonials */}
      <section id="reviews" className="py-24 px-6 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-xl">
              <h2 className="font-headline text-3xl md:text-5xl text-primary mb-4">
                From Confusion to Commission
              </h2>
              <p className="text-on-surface-variant text-lg">
                See how we've helped hundreds of students unlock their potential
                in the architectural landscape.
              </p>
            </div>
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md hover:bg-primary hover:text-white transition-colors">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md hover:bg-primary hover:text-white transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-glass space-y-6">
              <div className="flex gap-1 text-secondary">
                <span className="material-symbols-outlined filled">star</span>
                <span className="material-symbols-outlined filled">star</span>
                <span className="material-symbols-outlined filled">star</span>
                <span className="material-symbols-outlined filled">star</span>
                <span className="material-symbols-outlined filled">star</span>
              </div>
              <p className="italic text-on-surface leading-relaxed text-lg">
                "I was about to quit architecture until I had a session with the
                Brain Tuner team. They helped me realize my niche in sustainable
                design."
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100"
                  className="w-12 h-12 rounded-full object-cover"
                  alt="Ananya R."
                />
                <div>
                  <h4 className="font-bold text-primary">Ananya R.</h4>
                  <p className="text-sm text-on-surface-variant">B.Arch Student, CEPT</p>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-glass space-y-6">
              <div className="flex gap-1 text-secondary">
                <span className="material-symbols-outlined filled">star</span>
                <span className="material-symbols-outlined filled">star</span>
                <span className="material-symbols-outlined filled">star</span>
                <span className="material-symbols-outlined filled">star</span>
                <span className="material-symbols-outlined filled">star</span>
              </div>
              <p className="italic text-on-surface leading-relaxed text-lg">
                "The Advanced Planning package is worth every penny. It gave me a
                roadmap for internships that actually mattered."
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100"
                  className="w-12 h-12 rounded-full object-cover"
                  alt="Karthik S."
                />
                <div>
                  <h4 className="font-bold text-primary">Karthik S.</h4>
                  <p className="text-sm text-on-surface-variant">Junior Architect, Mumbai</p>
                </div>
              </div>
            </div>
            <div className="relative group cursor-pointer overflow-hidden rounded-xl shadow-card h-full min-h-[300px]">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 absolute inset-0"
                alt="Studio interior"
              />
              <div className="absolute inset-0 bg-primary/40 flex items-center justify-center transition-colors group-hover:bg-primary/50">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-4xl filled">
                    play_arrow
                  </span>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 text-white z-10">
                <p className="font-bold text-lg">Watch Success Story</p>
                <p className="text-sm opacity-90">Rohan M. (SPA Delhi)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PricingSection />

      {/* Authority / Founder Section */}
      <section id="about" className="py-24 px-6 bg-surface-container-highest/20 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-surface-variant rounded-full blur-[100px] -z-10 opacity-60"></div>
            <div className="relative">
              <img
                src="/bazith.jpg"
                className="rounded-xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full object-cover aspect-[4/5] object-top"
                alt="Founder portrait"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-card max-w-[240px]">
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">
                  Founder
                </p>
                <h4 className="font-headline text-primary font-bold text-xl mb-1">Bazith</h4>
                <p className="text-xs text-on-surface-variant leading-tight">
                  12+ Years Industry Experience, Leading Architectural Consultant
                </p>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-8 md:pl-8">
            <h2 className="font-headline text-3xl md:text-5xl text-primary leading-tight">
              The Vision Behind <br />
              Brain Tuner
            </h2>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              Brain Tuner by Roots was founded on a single observation: the bridge
              between architectural education and practice is broken. As an
              architect with over a decade of experience, I've seen brilliant
              minds get lost in generic career advice.
            </p>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              We don't just "consult." We tune your professional frequency to match
              the industry's evolving demands, ensuring you don't just find a job,
              but build a legacy.
            </p>
            <div className="flex gap-12 pt-4">
              <div className="transform hover:-translate-y-1 transition-transform">
                <p className="text-5xl font-extrabold text-secondary mb-1">15+</p>
                <p className="text-sm font-bold text-on-surface-variant uppercase tracking-tighter">
                  Awards Won
                </p>
              </div>
              <div className="transform hover:-translate-y-1 transition-transform">
                <p className="text-5xl font-extrabold text-secondary mb-1">200+</p>
                <p className="text-sm font-bold text-on-surface-variant uppercase tracking-tighter">
                  Collaborations
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Block */}
      <section className="py-24 px-6 md:px-12 mb-12">
        <div className="max-w-6xl mx-auto bg-primary rounded-[2rem] p-12 md:p-24 text-center text-on-primary relative overflow-hidden shadow-[0_30px_60px_-15px_rgba(24,73,117,0.5)]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/30 blur-[120px] rounded-full animate-blob"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-container/60 blur-[100px] rounded-full animate-blob animation-delay-2000"></div>

          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <h2 className="font-headline text-4xl md:text-6xl font-extrabold leading-tight">
              Don’t waste years <br />
              being confused
            </h2>
            <p className="text-on-primary-container text-xl opacity-90 mx-auto max-w-2xl">
              Your career is a structure. Make sure its foundation is solid before
              you start building.
            </p>
            <div className="pt-8">
              <a href="/book-now" className="inline-block bg-secondary text-on-secondary px-12 py-5 rounded-xl font-bold text-xl hover:opacity-90 active:scale-95 transition-all shadow-[0_15px_30px_-10px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.4)]">
                Book Your Session Now
              </a>
            </div>
            <p className="text-sm text-primary-fixed-dim uppercase tracking-[0.2em] font-bold pt-4 flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              Limited Availability per month
            </p>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    </>
  );
}
