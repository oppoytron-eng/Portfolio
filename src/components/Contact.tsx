import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../constants';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="contact" ref={containerRef} className="relative h-screen bg-transparent overflow-hidden flex items-center justify-center">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="relative z-10 w-full max-w-5xl px-8 flex flex-col items-center text-center">
        <div className="text-[10px] font-mono tracking-widest text-white/40 uppercase mb-8">
          [ 03 — Connection ]
        </div>
        
        <h2 className="text-6xl md:text-9xl font-bold tracking-tighter mb-12">
          LET'S BUILD <br /> SOMETHING BOLD.
        </h2>

        <form
          id="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            const subject = encodeURIComponent(`Portfolio inquiry from ${d.get('name')}`);
            const body = encodeURIComponent(`${d.get('message')}\n\n${d.get('name')} - ${d.get('email')}`);
            window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
          }}
          className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="group relative border-b border-white/20 pb-4">
            <input 
              type="text" 
              name="name"
              required
              placeholder="YOUR NAME" 
              className="w-full bg-transparent border-none outline-none text-xl font-light placeholder:text-white/20 focus:placeholder:text-white/40 transition-all uppercase tracking-tight"
            />
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-focus-within:w-full transition-all duration-500" />
          </div>
          <div className="group relative border-b border-white/20 pb-4">
            <input 
              type="email" 
              name="email"
              required
              placeholder="YOUR EMAIL" 
              className="w-full bg-transparent border-none outline-none text-xl font-light placeholder:text-white/20 focus:placeholder:text-white/40 transition-all uppercase tracking-tight"
            />
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-focus-within:w-full transition-all duration-500" />
          </div>
          <div className="md:col-span-2 group relative border-b border-white/20 pb-4">
            <textarea 
              name="message"
              required
              placeholder="MESSAGE" 
              rows={1}
              className="w-full bg-transparent border-none outline-none text-xl font-light placeholder:text-white/20 focus:placeholder:text-white/40 transition-all uppercase tracking-tight resize-none"
            />
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-focus-within:w-full transition-all duration-500" />
          </div>
        </form>

        <button type="submit" form="contact-form" className="group flex items-center gap-4 text-4xl md:text-6xl font-bold tracking-tighter hover:text-white/60 transition-colors">
          SEND INQUIRY <ArrowUpRight size={window.innerWidth < 768 ? 32 : 64} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
        </button>

        <footer className="mt-24 grid grid-cols-2 md:grid-cols-4 w-full gap-8 border-t border-white/10 pt-12">
          {SOCIAL_LINKS.map(social => (
            <a 
              key={social.name} 
              href={social.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] font-mono tracking-widest text-white/30 uppercase hover:text-white transition-colors"
            >
              {social.name}
            </a>
          ))}
        </footer>
      </div>
    </section>
  );
}
