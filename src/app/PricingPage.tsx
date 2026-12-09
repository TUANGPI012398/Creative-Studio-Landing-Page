import { motion, useScroll, useTransform } from 'motion/react';
import { Pricing } from './components/Pricing';
import { MotionBackground } from './components/MotionBackground';
import { FadeIn } from './components/FadeIn';

export function PricingPage() {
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
              <span className="text-[12px] font-normal text-[#ef233c] tracking-widest uppercase">Pricing Models</span>
            </div>
            <h1
              className="font-['Inter'] mb-6 tracking-tighter"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 64px)', fontWeight: 300, lineHeight: '1', letterSpacing: '-0.05em' }}
            >
              Subscription-based <br className="hidden md:block" />
              <span className="text-[#ef233c]">premium design</span>
            </h1>
            <p className="text-[14px] font-light text-zinc-400 mb-10 max-w-2xl mx-auto leading-[22.75px]">
              No more unpredictable scope creep or complex retainers. 
              Our subscription models offer flexible, transparent access to a world-class creative team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reusing Pricing component to render plans */}
      <Pricing />

      {/* Custom FAQ for Pricing Page */}
      <section className="py-24 px-6 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-light tracking-tighter mb-12 text-white text-center">Frequently Asked Questions</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FadeIn stagger staggerIndex={0}>
              <div className="bg-[#050505] border border-white/10 p-8 h-full hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
                <h4 className="text-lg text-white font-light mb-2">How fast do I get my designs?</h4>
                <p className="text-sm font-light text-zinc-400 leading-relaxed">
                  Most design requests are completed in just 48 hours or less on our Growth plan. More complex requests (like 3D motion or WebGL builds) can take longer but are handled iteratively.
                </p>
              </div>
            </FadeIn>
            <FadeIn stagger staggerIndex={1}>
              <div className="bg-[#050505] border border-white/10 p-8 h-full hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
                <h4 className="text-lg text-white font-light mb-2">Who handles the design work?</h4>
                <p className="text-sm font-light text-zinc-400 leading-relaxed">
                  You'll be working directly with the founders and our core senior design team. No juniors, no outsourcing, no bloated account management teams.
                </p>
              </div>
            </FadeIn>
            <FadeIn stagger staggerIndex={2}>
              <div className="bg-[#050505] border border-white/10 p-8 h-full hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
                <h4 className="text-lg text-white font-light mb-2">What if I don't like the design?</h4>
                <p className="text-sm font-light text-zinc-400 leading-relaxed">
                  No problem. We offer unlimited revisions across all our active subscriptions. We'll keep refining until you're 100% satisfied with the outcome.
                </p>
              </div>
            </FadeIn>
            <FadeIn stagger staggerIndex={3}>
              <div className="bg-[#050505] border border-white/10 p-8 h-full hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
                <h4 className="text-lg text-white font-light mb-2">Can I pause my subscription?</h4>
                <p className="text-sm font-light text-zinc-400 leading-relaxed">
                  Absolutely. We understand that workflow ebbs and flows. You can pause your subscription at any time and resume when your design needs ramp back up.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}