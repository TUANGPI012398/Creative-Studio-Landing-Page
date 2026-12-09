import { motion, useScroll, useTransform } from 'motion/react';
import { Testimonials } from './components/Testimonials';
import { MotionBackground } from './components/MotionBackground';
import { FadeIn } from './components/FadeIn';

export function AboutPage() {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 1000], [1, 1.05]);

  return (
    <div className="bg-[#000000] text-white font-['Inter'] min-h-screen pt-24 pb-20">
      <section className="relative px-6 py-24 border-b border-white/10 overflow-hidden">
        {/* Subtle background element */}
        <motion.div className="absolute inset-0 z-0 pointer-events-none opacity-30 mix-blend-screen origin-top" style={{ scale }}>
          <MotionBackground />
        </motion.div>
        
        <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0a0a0a] border border-white/10 mb-8 backdrop-blur-md">
              <span className="text-[12px] font-normal text-[#ef233c] tracking-widest uppercase">The Studio</span>
            </div>
            <h1
              className="font-['Inter'] mb-6 tracking-tighter"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 64px)', fontWeight: 300, lineHeight: '1', letterSpacing: '-0.05em' }}
            >
              Building the future of <br className="hidden md:block" />
              <span className="text-[#ef233c]">digital experiences</span>
            </h1>
            <p className="text-[14px] font-light text-zinc-400 mb-10 max-w-2xl mx-auto leading-[22.75px]">
              We are a team of designers, engineers, and strategists driven by a singular purpose: 
              to craft digital products that are as structurally profound as they are visually striking.
            </p>
          </motion.div>
        </div>
      </section>

      <FadeIn className="py-24 px-6 border-b border-white/10 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light tracking-tighter mb-8 text-white">Our Philosophy</h2>
          <div className="space-y-6 text-zinc-400 font-light leading-relaxed">
            <p>
              In a landscape cluttered with templates and shortcuts, we believe in the power of precision engineering. 
              Our work bridges the gap between cinematic aesthetic and rigorous technical execution. Every pixel, 
              every animation, and every line of code is intentional.
            </p>
            <p>
              We partner with ambitious founders, established enterprises, and forward-thinking creators who 
              refuse to compromise on quality. By integrating deep strategic insight with bleeding-edge technology, 
              we build brand architectures that command attention and drive compounding growth.
            </p>
          </div>
        </div>
      </FadeIn>

      <Testimonials />
    </div>
  );
}