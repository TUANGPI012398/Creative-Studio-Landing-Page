import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import UnicornScene from 'unicornstudio-react';

export function Hero() {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 1000], [1, 1.05]);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24 pb-20 relative overflow-hidden font-['Inter']">
      <motion.div className="absolute inset-0 z-0 pointer-events-none origin-top" style={{ scale }}>
        <div className="w-full h-full flex items-center justify-center relative">
          <UnicornScene
            projectId="t1vz8snSCDtvtvmKSktP"
            width="1440px"
            height="900px"
            scale={1}
            dpi={1.5}
            sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@2.1.9/dist/unicornStudio.umd.js"
          />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#050505] to-transparent"></div>
        </div>
      </motion.div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-none bg-[#0a0a0a] border border-white/10 mb-8 shadow-sm backdrop-blur-md">
            <div className="w-1.5 h-1.5 rounded-full bg-[#ef233c] animate-pulse"></div>
            <span className="text-[12px] font-normal text-white">Available for new projects</span>
          </div>

          {/* Main Headline */}
          <h1
            className="font-['Inter'] mb-6 tracking-tighter"
            style={{ fontSize: 'clamp(3rem, 8vw, 72px)', fontWeight: 300, lineHeight: '1', letterSpacing: '-0.05em' }}
          >
            Design your vision with{' '}
            <span className="text-[#ef233c]">creative excellence</span>
          </h1>

          {/* Supporting Text */}
          <p className="text-[14px] font-light text-zinc-400 mb-10 max-w-2xl mx-auto leading-[22.75px]">
            Premium brand, web, and creative services for ambitious teams. From strategy to launch, we craft experiences that convert.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-12">
            <button className="group relative px-[12px] py-[12px] bg-[#000000] text-white rounded-none border border-white/5 transition-all duration-300 hover:bg-white/5 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] text-[12px] font-normal flex items-center justify-center gap-2 min-w-[140px]">
              View Portfolio
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-[10px] py-[10px] text-white rounded-none border border-white/10 transition-all duration-300 hover:bg-white/5 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] text-[12px] font-normal min-w-[140px] flex items-center justify-center gap-2 bg-[#0a0a0a]">
              <Sparkles size={14} />
              Our Services
            </button>
          </div>

          {/* Value Props */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-[12px] font-normal text-zinc-500">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#ef233c]/10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#ef233c]"></div>
              </div>
              Top 1% Talent
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#ef233c]/10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#ef233c]"></div>
              </div>
              Unlimited Revisions
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#ef233c]/10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#ef233c]"></div>
              </div>
              Pause Anytime
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}