import { motion } from 'motion/react';
import { ArrowRight, TrendingUp } from 'lucide-react';

export function FeaturedWork() {
  const capabilities = [
    'Digital Strategy',
    'UI/UX Design',
    'Development',
    'Brand Identity',
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-6 h-full"
          >
            {/* Active Projects Card */}
            <div className="border border-white/10 bg-black p-8 relative overflow-hidden group hover:border-[#ef233c]/30 transition-all h-full flex flex-col">
              <div className="absolute top-4 right-4 flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-[#ef233c]"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
              </div>

              <div className="mb-6">
                <div className="text-xs tracking-widest text-[#ef233c] mb-4 font-['Manrope'] uppercase">
                  [ SYSTEM STATUS ]
                </div>
                <div className="text-sm text-zinc-500 mb-2 uppercase tracking-wide">
                  Active Projects
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-['Manrope']" style={{ fontSize: '4rem', fontWeight: 700, lineHeight: 1 }}>
                    24
                  </span>
                  <span className="text-[#ef233c] flex items-center gap-1" style={{ fontWeight: 600 }}>
                    <TrendingUp size={16} />
                    +52%
                  </span>
                </div>
                <p className="text-xs text-zinc-600 mt-2">
                  Global deployments across 3 regions
                </p>
              </div>

              <div className="border-t border-white/5 pt-6 mb-6 flex-grow">
                <div className="text-sm text-zinc-500 mb-2 uppercase tracking-wide">
                  Client Retention
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-['Manrope']" style={{ fontSize: '4rem', fontWeight: 700, lineHeight: 1 }}>
                    98
                  </span>
                  <span className="text-zinc-400">%</span>
                </div>
                <p className="text-xs text-zinc-600 mt-2">
                  Based on annual recurring contracts
                </p>
              </div>

              <button className="group/btn w-full py-3 border border-[#ef233c] text-[#ef233c] hover:bg-[#ef233c] hover:text-white transition-all flex items-center justify-center gap-2 mt-auto">
                <span className="text-xs tracking-widest uppercase" style={{ fontWeight: 600 }}>
                  View Dashboard
                </span>
                <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>

              {/* Corner Decorations */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/20"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/20"></div>
            </div>
          </motion.div>

          {/* Center Column - Featured Case Study */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="border border-white/10 bg-gradient-to-br from-black to-zinc-900 p-8 h-full relative overflow-hidden group hover:border-[#ef233c]/30 transition-all">
              <div className="absolute top-4 right-4">
                <button className="w-10 h-10 bg-[#ef233c] hover:bg-[#d41f35] flex items-center justify-center transition-colors">
                  <ArrowRight size={20} className="text-white" />
                </button>
              </div>

              <div className="mb-6">
                <div className="text-xs tracking-widest text-zinc-500 mb-4 font-['Manrope'] flex items-center gap-2">
                  ● FEATURED CASE STUDY
                </div>
                <h3 className="font-['Manrope'] mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>
                  NEON NEXUS
                </h3>
              </div>

              {/* Mockup Image Placeholder */}
              <div className="relative mb-6 aspect-[16/10] bg-gradient-to-br from-zinc-900 via-black to-zinc-900 rounded-lg overflow-hidden border border-white/5">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-[60%] h-[90%]">
                    {/* Phone mockup frame */}
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-black rounded-[2rem] border border-white/10 p-3 shadow-2xl">
                      {/* Screen content */}
                      <div className="w-full h-full bg-black rounded-[1.5rem] overflow-hidden relative">
                        {/* Red glow effect */}
                        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[80%] h-[40%] bg-[#ef233c] blur-[100px] opacity-30"></div>

                        {/* Graph lines simulation */}
                        <div className="absolute inset-0 p-4">
                          <div className="grid grid-cols-12 gap-1 h-full items-end opacity-30">
                            {[...Array(12)].map((_, i) => (
                              <div
                                key={i}
                                className="bg-[#ef233c]"
                                style={{ height: `${Math.random() * 80 + 20}%` }}
                              ></div>
                            ))}
                          </div>
                        </div>

                        {/* Red accent line */}
                        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#ef233c] to-transparent"></div>
                      </div>
                    </div>

                    {/* Phone shadow */}
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[70%] h-8 bg-[#ef233c] blur-3xl opacity-20"></div>
                  </div>
                </div>

                {/* Corner grid decoration */}
                <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-white/10"></div>
                <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-white/10"></div>
              </div>

              {/* Tags */}
              <div className="flex gap-4 mb-6 text-xs">
                <span className="px-3 py-1 border border-white/20 text-zinc-400 uppercase tracking-wider">
                  FinTech
                </span>
                <span className="px-3 py-1 border border-white/20 text-zinc-400 uppercase tracking-wider">
                  Web App
                </span>
                <span className="px-3 py-1 border border-white/20 text-zinc-400 uppercase tracking-wider">
                  2025
                </span>
              </div>

              <p className="text-zinc-400 leading-relaxed max-w-md">
                Redefining digital finance with a brutalist interface and real-time data visualization engine.
              </p>

              {/* Corner Decorations */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#ef233c]"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#ef233c]"></div>
            </div>
          </motion.div>

          {/* Right Column - Capabilities Index */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <div className="border border-white/10 bg-black p-8 h-full relative overflow-hidden group hover:border-[#ef233c]/30 transition-all">
              <div className="absolute top-4 right-4 flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#ef233c]"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
              </div>

              <div className="mb-8">
                <div className="text-xs tracking-widest text-[#ef233c] mb-2 font-['Manrope'] uppercase">
                  [ CAPABILITIES INDEX ]
                </div>
                <div className="w-12 h-px bg-gradient-to-r from-[#ef233c] to-transparent"></div>
              </div>

              <div className="space-y-6">
                {capabilities.map((capability, index) => (
                  <div
                    key={capability}
                    className="group/item border-b border-white/5 pb-6 last:border-0"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="text-xs text-zinc-600 mb-2">
                          {String(index + 1).padStart(2, '0')}
                        </div>
                        <div className="text-white group-hover/item:text-[#ef233c] transition-colors cursor-default" style={{ fontWeight: 500 }}>
                          {capability}
                        </div>
                      </div>
                      <div className="w-6 h-6 border border-white/20 group-hover/item:border-[#ef233c] flex items-center justify-center transition-colors">
                        <ArrowRight size={12} className="text-zinc-600 group-hover/item:text-[#ef233c] transition-colors" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom decoration */}
              <div className="absolute bottom-8 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

              {/* Corner Decorations */}
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/20"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/20"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
