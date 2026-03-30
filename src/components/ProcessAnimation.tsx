"use client";

import { motion, useInView, Variants } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const steps = [
  {
    id: 1,
    title: "Book a Call",
    desc: "Schedule a 45-minute diagnostic session to understand your current state and goals.",
    icon: "calendar_today",
    number: "01",
    top: "80%",
  },
  {
    id: 2,
    title: "Personalized Guidance",
    desc: "Deep dive into your personality, skills, and market trends with our expert consultants.",
    icon: "diversity_3",
    number: "02",
    top: "50%",
  },
  {
    id: 3,
    title: "Clear Roadmap",
    desc: "Walk away with a step-by-step architectural career plan tailored for the next 5 years.",
    icon: "map",
    number: "03",
    top: "20%",
  },
];

const ballVariants: Variants = {
  hidden: { left: "16.66%", top: "-20%", x: "-50%", y: "-100%", opacity: 0, scale: 0 },
  
  // Vertical drop + natural bounces
  step0: { 
    left: "16.66%", 
    top: ["-20%", "80%", "65%", "80%", "75%", "80%"], 
    x: "-50%", y: "-100%", opacity: 1, scale: 1, 
    transition: { 
      duration: 1.2,
      times: [0, 0.4, 0.6, 0.8, 0.9, 1],
      top: { ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeIn"] }
    } 
  },
  
  // Arc right to Step 2
  step1: { 
    left: ["16.66%", "33.33%", "50%", "50%", "50%"], 
    top: ["80%", "30%", "50%", "45%", "50%"], 
    x: "-50%", y: "-100%", opacity: 1, scale: 1, 
    transition: { 
      duration: 1.0,
      times: [0, 0.5, 0.8, 0.9, 1],
      left: { ease: ["linear", "linear", "linear", "linear"] },
      top: { ease: ["easeOut", "easeIn", "easeOut", "easeIn"] }
    } 
  },
  
  // Arc right to Step 3
  step2: { 
    left: ["50%", "66.66%", "83.33%", "83.33%", "83.33%"], 
    top: ["50%", "5%", "20%", "15%", "20%"], 
    x: "-50%", y: "-100%", opacity: 1, scale: 1, 
    transition: { 
      duration: 1.0,
      times: [0, 0.5, 0.8, 0.9, 1],
      left: { ease: ["linear", "linear", "linear", "linear"] },
      top: { ease: ["easeOut", "easeIn", "easeOut", "easeIn"] }
    } 
  },
  
  // Morph to hat
  step3: { 
    left: "83.33%", top: "20%", 
    x: "-50%", y: "-100%", opacity: 0, scale: 0, 
    transition: { duration: 0.3 } 
  },
};

export default function ProcessAnimation() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });
  const [activeState, setActiveState] = useState(-1);

  useEffect(() => {
    let timers: ReturnType<typeof setTimeout>[] = [];
    if (isInView) {
      // Small initial delay so user sees it empty first
      timers.push(setTimeout(() => setActiveState(0), 400));
      timers.push(setTimeout(() => setActiveState(1), 1800));
      timers.push(setTimeout(() => setActiveState(2), 3200));
      timers.push(setTimeout(() => setActiveState(3), 4500));
    } else {
      setActiveState(-1);
    }
    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  return (
    <section id="process" className="py-24 px-6 overflow-hidden relative bg-white" ref={containerRef}>
      <div className="max-w-7xl mx-auto mb-12">
        <h2 className="font-headline text-3xl md:text-5xl text-center text-[#1a2b4b] font-extrabold mb-4">
          The Tuning Process
        </h2>
        <p className="text-center text-on-surface-variant max-w-2xl mx-auto px-4">
          A clear, step-by-step ascension to your professional career goals.
        </p>
        
        {/* Mobile Swipe Instruction */}
        <div className="md:hidden flex items-center justify-center gap-2 mt-8 text-[#8BBB48] font-bold text-[13px] text-center bg-[#8BBB48]/10 py-3 px-5 rounded-full mx-auto max-w-[90%] border border-[#8BBB48]/20 shadow-sm animate-pulse w-max">
          <span className="material-symbols-outlined text-lg shrink-0">swipe</span>
          <span>Swipe right to see the process to get you into your dream university</span>
        </div>
      </div>

      <div className="w-full overflow-x-auto hide-scrollbar snap-x snap-mandatory pt-12 pb-24">
        <div className="relative w-[1000px] md:w-full md:max-w-6xl mx-auto h-[500px] md:h-[550px] snap-center">
          
          {/* Base SVG Drawing the Stairs */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            {/* Shaded Area Below Stairs */}
            <polygon 
              points="0,100 100,100 100,20 66.66,20 66.66,50 33.33,50 33.33,80 0,80" 
              className="fill-surface-variant/10" 
            />
            {/* Orange/Secondary Staircase Line */}
            <path 
              d="M 0 80 L 33.33 80 L 33.33 50 L 66.66 50 L 66.66 20 L 100 20" 
              fill="none" 
              className="stroke-[#E65A28]" // matching the image's vibrant orange
              strokeWidth="4" 
              vectorEffect="non-scaling-stroke" 
              strokeLinejoin="round" 
              strokeLinecap="round" 
            />
          </svg>

          {/* Arrow Tip at the end of the line */}
          <div className="absolute right-0 top-[20%] w-[18px] h-[18px] border-t-[4px] border-r-[4px] border-[#E65A28] rotate-45 -translate-y-[2px] -translate-x-[2px]" />

          {/* The Bouncing Ball */}
          <motion.div
            variants={ballVariants}
            initial="hidden"
            animate={activeState === -1 ? "hidden" : `step${Math.min(activeState, 3)}`}
            className="absolute w-10 h-10 bg-[#E65A28] rounded-full z-20 shadow-[0_10px_20px_rgba(230,90,40,0.5)]"
          />

          {/* Glowing Hat transformation sequence */}
          {activeState >= 3 && (
            <motion.div
              initial={{ scale: 0, rotate: -45, x: "-50%", y: "-100%", opacity: 0 }}
              animate={{ scale: 1.5, rotate: 0, x: "-50%", y: "-100%", opacity: 1 }}
              transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
              className="absolute z-30 flex items-center justify-center -translate-y-[.5rem]"
              style={{ left: "83.33%", top: "20%" }}
            >
              <div className="absolute w-24 h-24 bg-yellow-400/40 blur-2xl rounded-full animate-pulse" />
              <div className="absolute w-16 h-16 bg-yellow-500/60 blur-xl rounded-full" />
              <GraduationCap
                size={56}
                className="text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,1)] relative z-10"
                strokeWidth={2}
              />
            </motion.div>
          )}

          {/* Grid Layout for Steps Text & Icons */}
          <div className="absolute inset-0 flex">
            {steps.map((step, index) => (
              <div key={step.id} className="flex-1 relative border-l border-transparent">
                
                {/* Content Above the Line */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ 
                    opacity: activeState >= index ? 1 : 0.3, 
                    y: activeState >= index ? 0 : 15 
                  }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="absolute w-full -translate-y-full px-6 pb-6 flex justify-end items-end gap-4"
                  style={{ top: step.top }}
                >
                  <div className="text-right flex-1 border-r-2 border-transparent">
                    <h3 className="font-headline text-2xl md:text-3xl text-[#1a2b4b] font-extrabold pb-1">
                      {step.title}
                    </h3>
                    <p className="text-[13px] md:text-sm text-on-surface-variant leading-relaxed max-w-[240px] ml-auto">
                      {step.desc}
                    </p>
                  </div>
                  <div 
                    className="text-6xl md:text-7xl font-headline font-extrabold leading-none select-none tracking-tighter"
                    style={{ color: '#1a2b4b' }}
                  >
                    {step.number}
                  </div>
                </motion.div>

                {/* Icon Below the Line inside shaded area */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: activeState >= index ? 1 : 0.3, 
                    scale: activeState >= index ? 1 : 0.8 
                  }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="absolute w-full pt-8 flex justify-center"
                  style={{ top: step.top }}
                >
                  <div className="w-16 h-16 rounded-full bg-white/60 shadow-md flex items-center justify-center ring-4 ring-white/20 backdrop-blur-sm">
                    <span className="material-symbols-outlined text-3xl text-[#1a2b4b]">
                      {step.icon}
                    </span>
                  </div>
                </motion.div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
