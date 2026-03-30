"use client";

import { useRef, useState } from "react";

const posts = [
  {
    id: 1,
    url: "https://www.instagram.com/p/DU_EyV1CV8i/"
  },
  {
    id: 2,
    url: "https://www.instagram.com/p/DVgaGsmkw7x/"
  },
  {
    id: 3,
    url: "https://www.instagram.com/p/DWL6JmRD0fK/"
  }
];

export default function InstagramCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-24 px-6 bg-surface-container-low overflow-hidden relative">
      <div className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E1306C]/10 text-[#E1306C] rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <span className="material-symbols-outlined text-sm">photo_camera</span>
            Social
          </div>
          <h2 className="font-headline text-3xl md:text-5xl text-primary">
            Join Our Community
          </h2>
          <p className="text-on-surface-variant mt-4 text-lg max-w-xl">
            Daily insights, portfolio tips, and behind-the-scenes of tuning architectural careers.
          </p>
        </div>
        <a 
          href="https://www.instagram.com/braintuner_roots/" 
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-gradient-to-tr from-[#F56040] via-[#E1306C] to-[#833AB4] text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
        >
          Follow @braintuner_roots
          <span className="material-symbols-outlined text-sm">open_in_new</span>
        </a>
      </div>

      {/* Carousel Track */}
      <div 
        className="w-full relative cursor-auto"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div 
          ref={containerRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-12 hide-scrollbar px-6 md:px-0 md:justify-center items-center"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {posts.map((post) => (
            <div
              key={post.id}
              className="block min-w-[340px] md:min-w-[400px] h-[550px] bg-white rounded-2xl shadow-card overflow-hidden snap-center relative"
            >
              {/* Instagram blockquote iframe method */}
              <iframe
                src={`${post.url}embed/captioned`}
                className="w-full h-full border-none pointer-events-auto bg-white"
                frameBorder="0"
                scrolling="no"
                loading="lazy"
              ></iframe>
            </div>
          ))}
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
