import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Box, Layers, Monitor, Target, Zap } from 'lucide-react';
import { MotionBackground } from './components/MotionBackground';
import { FadeIn } from './components/FadeIn';

export function ServicesPage() {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 1000], [1, 1.05]);

  return (
    <div className="bg-[#000000] text-white font-['Inter'] min-h-screen pt-24 pb-20">
      {/* 1. Services Hero Section */}
      <section className="relative px-6 py-24 border-b border-white/10 overflow-hidden">
        {/* Subtle background element */}
        <motion.div 
          className="absolute inset-0 z-0 pointer-events-none opacity-30 mix-blend-screen origin-top"
          style={{ scale }}
        >
          <MotionBackground />
        </motion.div>
        
        <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0a0a0a] border border-white/10 mb-8 backdrop-blur-md">
              <span className="text-[12px] font-normal text-[#ef233c] tracking-widest uppercase">Our Capabilities</span>
            </div>
            <h1
              className="font-['Inter'] mb-6 tracking-tighter"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 64px)', fontWeight: 300, lineHeight: '1', letterSpacing: '-0.05em' }}
            >
              Precision engineering for <br className="hidden md:block" />
              <span className="text-[#ef233c]">digital excellence</span>
            </h1>
            <p className="text-[14px] font-light text-zinc-400 mb-10 max-w-2xl mx-auto leading-[22.75px]">
              We offer a comprehensive suite of premium creative and technical services. 
              Each capability is designed to integrate seamlessly, building systems that scale and inspire.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Detailed Capabilities Grid */}
      <section className="py-24 px-6 relative max-w-[1440px] mx-auto border-x border-white/10" style={{ borderImage: 'linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.02)) 1' }}>
        
        {/* Tactical Corner Brackets */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/40 -translate-x-[1px] -translate-y-[1px] z-50 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/40 translate-x-[1px] -translate-y-[1px] z-50 pointer-events-none"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          
          {/* Item 1 */}
          <FadeIn stagger staggerIndex={0} className="h-full">
            <div className="bg-[#050505] p-12 lg:p-16 flex flex-col group relative overflow-hidden h-full hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-[#ef233c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="w-12 h-12 border border-white/10 flex items-center justify-center mb-8 text-white/50 group-hover:text-[#ef233c] group-hover:border-[#ef233c]/30 transition-all duration-500">
                <Layers size={20} />
              </div>
              <h3 className="text-2xl font-light tracking-tight mb-4 text-white">Brand Architecture</h3>
              <p className="text-sm font-light text-zinc-400 leading-relaxed mb-8 flex-1">
                We don't just design logos; we architect comprehensive brand systems. From positioning strategy and voice definition to typography and cohesive visual languages, we build brands designed to dominate their categories.
              </p>
              <ul className="space-y-3 text-sm text-zinc-500 font-light mt-auto">
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> Visual Identity Systems</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> Brand Guidelines</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> Narrative & Messaging</li>
              </ul>
            </div>
          </FadeIn>

          {/* Item 2 */}
          <FadeIn stagger staggerIndex={1} className="h-full">
            <div className="bg-[#050505] p-12 lg:p-16 flex flex-col group relative overflow-hidden h-full hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-bl from-[#ef233c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="w-12 h-12 border border-white/10 flex items-center justify-center mb-8 text-white/50 group-hover:text-[#ef233c] group-hover:border-[#ef233c]/30 transition-all duration-500">
                <Monitor size={20} />
              </div>
              <h3 className="text-2xl font-light tracking-tight mb-4 text-white">Web Engineering</h3>
              <p className="text-sm font-light text-zinc-400 leading-relaxed mb-8 flex-1">
                High-performance web platforms built with modern stacks (React, Next.js, WebGL). We engineer experiences that are lighting-fast, structurally sound, and meticulously animated for maximum engagement.
              </p>
              <ul className="space-y-3 text-sm text-zinc-500 font-light mt-auto">
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> Premium Marketing Sites</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> WebGL & Creative Coding</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> CMS Integration</li>
              </ul>
            </div>
          </FadeIn>

          {/* Item 3 */}
          <FadeIn stagger staggerIndex={2} className="h-full">
            <div className="bg-[#050505] p-12 lg:p-16 flex flex-col group relative overflow-hidden h-full hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#ef233c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="w-12 h-12 border border-white/10 flex items-center justify-center mb-8 text-white/50 group-hover:text-[#ef233c] group-hover:border-[#ef233c]/30 transition-all duration-500">
                <Box size={20} />
              </div>
              <h3 className="text-2xl font-light tracking-tight mb-4 text-white">Product Design (UX/UI)</h3>
              <p className="text-sm font-light text-zinc-400 leading-relaxed mb-8 flex-1">
                Intuitive interfaces driven by deep user research. We design digital products and web applications that simplify complex workflows, prioritizing clarity, aesthetic polish, and seamless micro-interactions.
              </p>
              <ul className="space-y-3 text-sm text-zinc-500 font-light mt-auto">
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> Interface Design (UI)</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> User Experience (UX)</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> Design Systems</li>
              </ul>
            </div>
          </FadeIn>

          {/* Item 4 */}
          <FadeIn stagger staggerIndex={3} className="h-full">
            <div className="bg-[#050505] p-12 lg:p-16 flex flex-col group relative overflow-hidden h-full hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-tl from-[#ef233c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="w-12 h-12 border border-white/10 flex items-center justify-center mb-8 text-white/50 group-hover:text-[#ef233c] group-hover:border-[#ef233c]/30 transition-all duration-500">
                <Target size={20} />
              </div>
              <h3 className="text-2xl font-light tracking-tight mb-4 text-white">Strategic Growth</h3>
              <p className="text-sm font-light text-zinc-400 leading-relaxed mb-8 flex-1">
                Data-backed execution plans designed to scale your business. We analyze market gaps and optimize funnels to ensure your creative investment delivers measurable, compounding ROI.
              </p>
              <ul className="space-y-3 text-sm text-zinc-500 font-light mt-auto">
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> Conversion Optimization</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> Market Positioning</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ef233c] rounded-full" /> Content Strategy</li>
              </ul>
            </div>
          </FadeIn>

        </div>
      </section>

      {/* 3. Workflow / Process */}
      <section className="py-24 px-6 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-light tracking-tighter mb-4">The Execution Model</h2>
            <p className="text-sm font-light text-zinc-400 max-w-xl">A transparent, rigorous process engineered to deliver premium results on a predictable timeline.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn stagger staggerIndex={0}>
              <div className="border border-white/10 bg-[#050505] p-8 h-full hover:border-[#ef233c]/50 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(239,35,60,0.05)] transition-all duration-500">
                <div className="text-[10px] text-zinc-500 mb-4 tracking-widest font-mono">PHASE 01</div>
                <h4 className="text-lg font-light mb-3 text-white">Discovery & Strategy</h4>
                <p className="text-xs font-light text-zinc-400 leading-relaxed">
                  Deep-dive workshops to uncover your market position, define the technical requirements, and establish the strategic North Star for the project.
                </p>
              </div>
            </FadeIn>
            <FadeIn stagger staggerIndex={1}>
              <div className="border border-white/10 bg-[#050505] p-8 h-full hover:border-[#ef233c]/50 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(239,35,60,0.05)] transition-all duration-500">
                <div className="text-[10px] text-zinc-500 mb-4 tracking-widest font-mono">PHASE 02</div>
                <h4 className="text-lg font-light mb-3 text-white">Creative & Architecture</h4>
                <p className="text-xs font-light text-zinc-400 leading-relaxed">
                  Translating strategy into wireframes, visual concepts, and technical blueprints. We establish the look, feel, and structural logic of the experience.
                </p>
              </div>
            </FadeIn>
            <FadeIn stagger staggerIndex={2}>
              <div className="border border-white/10 bg-[#050505] p-8 h-full hover:border-[#ef233c]/50 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(239,35,60,0.05)] transition-all duration-500">
                <div className="text-[10px] text-zinc-500 mb-4 tracking-widest font-mono">PHASE 03</div>
                <h4 className="text-lg font-light mb-3 text-white">Execution & Launch</h4>
                <p className="text-xs font-light text-zinc-400 leading-relaxed">
                  Pixel-perfect development, rigorous QA testing across devices, and a coordinated deployment designed to make maximum impact on day one.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 text-center">
        <h2 className="text-4xl font-light tracking-tighter mb-6 text-white">Ready to elevate your brand?</h2>
        <p className="text-sm text-zinc-400 font-light mb-10 max-w-md mx-auto">
          Partner with our studio to access top-tier creative and technical capabilities.
        </p>
        <button className="px-[12px] py-[12px] bg-[#ef233c] text-white rounded-none transition-all hover:bg-[#d41f35] text-[12px] font-normal inline-flex items-center justify-center gap-2 min-w-[160px]">
          <Zap size={14} />
          Start a Project
        </button>
      </section>
    </div>
  );
}