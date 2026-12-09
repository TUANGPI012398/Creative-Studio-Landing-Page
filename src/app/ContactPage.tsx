import { motion, useScroll, useTransform } from 'motion/react';
import { ContactForm } from './components/ContactForm';
import { MotionBackground } from './components/MotionBackground';
import { FadeIn } from './components/FadeIn';

export function ContactPage() {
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
              <span className="text-[12px] font-normal text-[#ef233c] tracking-widest uppercase">Contact Us</span>
            </div>
            <h1
              className="font-['Inter'] mb-6 tracking-tighter"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 64px)', fontWeight: 300, lineHeight: '1', letterSpacing: '-0.05em' }}
            >
              Start your next <br className="hidden md:block" />
              <span className="text-[#ef233c]">great project</span>
            </h1>
            <p className="text-[14px] font-light text-zinc-400 mb-10 max-w-2xl mx-auto leading-[22.75px]">
              Ready to elevate your digital presence? Reach out to our team for a strategy session.
              We're currently taking on select clients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Embed the ContactForm */}
      <ContactForm />

      <section className="py-12 px-6 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <FadeIn stagger staggerIndex={0}>
              <div className="p-8 border border-white/10 bg-[#050505] hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
                <h4 className="text-xs uppercase tracking-widest text-[#ef233c] font-normal mb-2">General Inquiries</h4>
                <p className="text-sm font-light text-zinc-400">hello@creativestudio.co</p>
              </div>
            </FadeIn>
            <FadeIn stagger staggerIndex={1}>
              <div className="p-8 border border-white/10 bg-[#050505] hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
                <h4 className="text-xs uppercase tracking-widest text-[#ef233c] font-normal mb-2">Careers</h4>
                <p className="text-sm font-light text-zinc-400">join@creativestudio.co</p>
              </div>
            </FadeIn>
            <FadeIn stagger staggerIndex={2}>
              <div className="p-8 border border-white/10 bg-[#050505] hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
                <h4 className="text-xs uppercase tracking-widest text-[#ef233c] font-normal mb-2">Location</h4>
                <p className="text-sm font-light text-zinc-400">123 Design District<br/>Los Angeles, CA 90013</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}