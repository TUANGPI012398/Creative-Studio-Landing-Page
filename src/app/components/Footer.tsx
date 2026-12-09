import { Twitter, Linkedin, Instagram, Github } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-white/10 py-16 px-6 bg-[#000000] text-white antialiased selection:bg-[#ef233c] selection:text-white relative overflow-x-hidden font-['Inter']">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="font-['Inter'] mb-4 tracking-tighter" style={{ fontSize: '2rem', fontWeight: 300 }}>
              Creative
            </div>
            <p className="text-[14px] text-zinc-400 mb-6 max-w-md font-light leading-[22.75px]">
              Premium creative services for ambitious teams. We help you build brands and products that people love.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-none bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-transparent hover:border-white/10">
                <Twitter size={14} className="text-zinc-400" />
              </a>
              <a href="#" className="w-10 h-10 rounded-none bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-transparent hover:border-white/10">
                <Linkedin size={14} className="text-zinc-400" />
              </a>
              <a href="#" className="w-10 h-10 rounded-none bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-transparent hover:border-white/10">
                <Instagram size={14} className="text-zinc-400" />
              </a>
              <a href="#" className="w-10 h-10 rounded-none bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-transparent hover:border-white/10">
                <Github size={14} className="text-zinc-400" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-['Inter'] text-[14px] mb-4 font-normal text-white">
              Services
            </h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('services')} className="text-[14px] font-light text-zinc-400 hover:text-white transition-colors">
                  Brand Identity
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-[14px] font-light text-zinc-400 hover:text-white transition-colors">
                  Web Design
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-[14px] font-light text-zinc-400 hover:text-white transition-colors">
                  Strategy
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-[14px] font-light text-zinc-400 hover:text-white transition-colors">
                  Art Direction
                </button>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-['Inter'] text-[14px] mb-4 font-normal text-white">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('testimonials')} className="text-[14px] font-light text-zinc-400 hover:text-white transition-colors">
                  About
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('pricing')} className="text-[14px] font-light text-zinc-400 hover:text-white transition-colors">
                  Pricing
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="text-[14px] font-light text-zinc-400 hover:text-white transition-colors">
                  Contact
                </button>
              </li>
              <li>
                <a href="#" className="text-[14px] font-light text-zinc-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] font-light text-zinc-500 uppercase tracking-widest">
            © 2026 Creative. All rights reserved.
          </p>
          <div className="flex gap-6 text-[12px] font-light uppercase tracking-widest">
            <a href="#" className="text-zinc-500 hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors">
              Cookies
            </a>
          </div>
        </div>

        {/* Decorative Large Wordmark */}
        <div className="mt-16 text-center border-t border-white/5 pt-16">
          <div
            className="font-['Inter'] text-transparent bg-clip-text bg-gradient-to-b from-zinc-800 to-[#000000] tracking-tighter"
            style={{ fontSize: 'clamp(4rem, 12vw, 12rem)', fontWeight: 300, lineHeight: 1, letterSpacing: '-0.05em' }}
          >
            CREATIVE
          </div>
        </div>
      </div>
    </footer>
  );
}