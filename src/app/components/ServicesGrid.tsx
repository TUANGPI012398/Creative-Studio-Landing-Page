import { motion } from 'motion/react';
import { Palette, Globe, Compass, TrendingUp, Camera } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { useNavigate } from 'react-router';

const services = [
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Launch-ready brand systems that capture your vision and resonate with your audience.',
    accent: 'from-pink-500 to-rose-500',
  },
  {
    icon: Globe,
    title: 'Web Design',
    description: 'High-converting marketing sites built with precision, speed, and attention to every detail.',
    accent: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Compass,
    title: 'Art Direction',
    description: 'Visual storytelling that elevates your brand and creates memorable experiences.',
    accent: 'from-violet-500 to-purple-500',
  },
  {
    icon: TrendingUp,
    title: 'Strategy',
    description: 'Data-driven positioning and go-to-market strategies for ambitious growth.',
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Camera,
    title: 'Content Production',
    description: 'Professional photography, video, and content that brings your vision to life.',
    accent: 'from-orange-500 to-red-500',
  },
];

export function ServicesGrid() {
  const navigate = useNavigate();

  return (
    <section id="services" className="py-24 px-6 bg-[#000000] text-white antialiased selection:bg-[#ef233c] selection:text-white relative overflow-x-hidden font-['Inter']">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          eyebrow="02. Premium Features"
          title={
            <>
              Premium{' '}
              <span 
                className="text-transparent bg-clip-text" 
                style={{ backgroundImage: 'linear-gradient(to right, #ef233c, #ff4d6d)' }}
              >
                Features
              </span>
            </>
          }
          description="Everything you need to build a powerful brand and digital presence."
          buttonText="View All Services"
          onButtonClick={() => navigate('/services')}
        />

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {/* 1. Brand Identity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="col-span-1 md:col-span-2 group relative flex flex-col bg-zinc-900/20 border border-white/10 hover:border-white/20 transition-all duration-500 rounded-none overflow-hidden items-stretch"
          >
            <div className="h-56 relative overflow-hidden bg-zinc-900/20 border-b border-white/10 p-6 flex flex-col justify-between">
              <div className="absolute inset-0 bg-gradient-to-br from-[#ef233c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <motion.div className="flex justify-between items-start z-10 transform group-hover:scale-105 transition-transform duration-700">
                 <motion.div animate={{ filter: ["blur(2px)", "blur(0px)", "blur(2px)"] }} transition={{ duration: 4, repeat: Infinity }}>
                    <span className="font-['Inter'] text-5xl font-light text-white tracking-tight">Aa</span>
                    <div className="text-[10px] text-zinc-500 mt-2 uppercase tracking-widest font-normal">Inter</div>
                 </motion.div>
                 <div className="flex gap-2">
                    <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0 }} className="w-5 h-5 rounded-full bg-[#ef233c]" />
                    <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }} className="w-5 h-5 rounded-full bg-white" />
                    <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }} className="w-5 h-5 rounded-full bg-zinc-800" />
                 </div>
              </motion.div>
              <div className="flex gap-4 mt-auto z-10 transform group-hover:translate-x-2 transition-transform duration-700">
                 <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-md">
                    <div className="w-4 h-4 rounded-full bg-white/60" />
                 </div>
                 <div className="w-10 h-10 rounded-none bg-white/5 border border-dashed border-white/20 flex items-center justify-center backdrop-blur-md">
                    <div className="w-5 h-5 rotate-45 border-2 border-white/60" />
                 </div>
                 <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-md">
                    <div className="w-5 h-2 rounded-full bg-[#ef233c]/80" />
                 </div>
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-center bg-transparent">
              <h3 className="font-['Inter'] text-2xl font-light text-white mb-3 tracking-tight">Brand Identity</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">Crafting cohesive visual systems, logos, typography, and color palettes that define your digital presence.</p>
            </div>
          </motion.div>

          {/* 2. Web Design */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-1 md:col-span-2 group relative flex flex-col bg-zinc-900/20 border border-white/10 hover:border-white/20 transition-all duration-500 rounded-none overflow-hidden items-stretch"
          >
            <div className="h-56 relative overflow-hidden bg-zinc-900/20 border-b border-white/10 p-4 flex items-center justify-center">
              <motion.div
                 initial={{ y: 30, opacity: 0 }}
                 whileInView={{ y: 0, opacity: 1 }}
                 transition={{ duration: 0.8 }}
                 className="w-full h-full max-w-[220px] bg-[#050505] border border-white/10 rounded-none shadow-2xl flex flex-col overflow-hidden relative group-hover:-translate-y-2 transition-transform duration-700"
              >
                 <div className="h-4 bg-white/5 flex items-center px-2 gap-1.5 border-b border-white/5">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                 </div>
                 <div className="flex-1 p-3 flex gap-3 relative overflow-hidden">
                    <div className="flex-1 flex flex-col gap-2 pt-2">
                       <motion.div animate={{ opacity: [0, 1] }} transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }} className="w-3/4 h-2 bg-white/20 rounded-none" />
                       <motion.div animate={{ opacity: [0, 1] }} transition={{ duration: 1.5, delay: 0.2, repeat: Infinity, repeatType: "reverse" }} className="w-1/2 h-2 bg-white/10 rounded-none" />
                       <motion.div animate={{ opacity: [0, 1] }} transition={{ duration: 1.5, delay: 0.4, repeat: Infinity, repeatType: "reverse" }} className="w-full h-1 bg-white/5 rounded-none mt-2" />
                       <motion.div animate={{ opacity: [0, 1] }} transition={{ duration: 1.5, delay: 0.5, repeat: Infinity, repeatType: "reverse" }} className="w-4/5 h-1 bg-white/5 rounded-none" />
                    </div>
                    <div className="w-12 h-20 bg-white/5 rounded-none relative overflow-hidden">
                       <motion.div
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-full"
                       />
                    </div>
                 </div>
              </motion.div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-center bg-transparent">
              <h3 className="font-['Inter'] text-2xl font-light text-white mb-3 tracking-tight">Web Design</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">Immersive web experiences and conversion-focused layouts with fluid motion and interactive design.</p>
            </div>
          </motion.div>

          {/* 3. UI/UX Design */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="col-span-1 md:col-span-2 group relative flex flex-col bg-zinc-900/20 border border-white/10 hover:border-white/20 transition-all duration-500 rounded-none overflow-hidden items-stretch"
          >
            <div className="h-56 relative overflow-hidden bg-zinc-900/20 border-b border-white/10 flex items-center justify-center">
              <div className="w-48 bg-[#050505] border border-white/10 rounded-none p-4 shadow-xl relative z-10 group-hover:scale-105 transition-transform duration-700">
                 <div className="w-20 h-2 bg-white/20 rounded-none mb-4" />
                 <div className="flex justify-between items-center mb-4">
                    <div className="w-14 h-1.5 bg-white/10 rounded-none" />
                    <div className="w-7 h-3.5 bg-white/10 rounded-full relative">
                       <motion.div animate={{ x: [0, 14, 0], backgroundColor: ["#52525b", "#ef233c", "#52525b"] }} transition={{ duration: 4, repeat: Infinity }} className="absolute left-[1px] top-[1px] w-2.5 h-2.5 rounded-full bg-zinc-500 shadow-sm" />
                    </div>
                 </div>
                 <div className="w-full h-8 bg-white/5 rounded-none mb-4 border border-white/5 border-dashed" />
                 <div className="flex gap-2">
                    <div className="flex-1 h-6 bg-[#ef233c]/90 rounded-none flex items-center justify-center"><div className="w-8 h-1 bg-white/50 rounded-none" /></div>
                    <div className="flex-1 h-6 bg-white/5 border border-white/10 rounded-none flex items-center justify-center"><div className="w-8 h-1 bg-white/20 rounded-none" /></div>
                 </div>
              </div>
              <motion.div
                 animate={{ x: [0, 45, 0], y: [0, -30, 0] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute z-20 w-5 h-5 text-white drop-shadow-lg pointer-events-none"
              >
                 <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M4.5 3.75a.75.75 0 00-1.28.53l2.25 15.75a.75.75 0 001.44.06l3.15-8.4 8.4-3.15a.75.75 0 00-.06-1.44L4.5 3.75z" stroke="#000" strokeWidth="1" /></svg>
              </motion.div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-center bg-transparent">
              <h3 className="font-['Inter'] text-2xl font-light text-white mb-3 tracking-tight">UI/UX Design</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">Building intuitive interface systems and optimizing user journeys for modern digital products.</p>
            </div>
          </motion.div>

          {/* 4. Strategy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="col-span-1 md:col-span-3 group relative flex flex-col bg-zinc-900/20 border border-white/10 hover:border-white/20 transition-all duration-500 rounded-none overflow-hidden items-stretch"
          >
            <div className="h-64 relative overflow-hidden bg-zinc-900/20 border-b border-white/10 p-8 flex items-end justify-between">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
              
              <div className="relative z-10 flex flex-col justify-end h-full transform group-hover:translate-x-2 transition-transform duration-700">
                 <div className="text-zinc-500 text-xs uppercase tracking-widest mb-2 font-normal">Growth Rate</div>
                 <div className="flex items-baseline gap-1">
                    <span className="font-['Inter'] text-6xl font-light text-white tracking-tighter">+</span>
                    <span className="font-['Inter'] text-6xl font-light text-white tracking-tighter">128</span>
                    <span className="text-[#ef233c] font-light text-3xl ml-1">%</span>
                 </div>
              </div>
              <div className="relative z-10 flex items-end gap-3 h-32 transform group-hover:scale-105 transition-transform duration-700 origin-bottom">
                 <motion.div animate={{ height: ["40%", "60%", "40%"] }} transition={{ duration: 4, repeat: Infinity }} className="w-8 bg-white/10 rounded-none" />
                 <motion.div animate={{ height: ["30%", "50%", "30%"] }} transition={{ duration: 4, repeat: Infinity, delay: 0.3 }} className="w-8 bg-white/10 rounded-none" />
                 <motion.div animate={{ height: ["60%", "80%", "60%"] }} transition={{ duration: 4, repeat: Infinity, delay: 0.6 }} className="w-8 bg-white/10 rounded-none" />
                 <motion.div animate={{ height: ["80%", "100%", "80%"] }} transition={{ duration: 4, repeat: Infinity, delay: 0.9 }} className="w-8 bg-[#ef233c] rounded-none shadow-[0_0_20px_rgba(239,35,60,0.4)]" />
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-center bg-transparent">
              <h3 className="font-['Inter'] text-2xl font-light text-white mb-3 tracking-tight">Strategy</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light max-w-lg">Leveraging data-driven insights and market analysis to build robust brand positioning and sustainable growth strategies.</p>
            </div>
          </motion.div>

          {/* 5. Content / Motion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="col-span-1 md:col-span-3 group relative flex flex-col bg-zinc-900/20 border border-white/10 hover:border-white/20 transition-all duration-500 rounded-none overflow-hidden items-stretch"
          >
            <div className="h-64 relative overflow-hidden bg-zinc-900/20 border-b border-white/10 flex items-center justify-center">
              <motion.div
                 animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.25, 0.1] }}
                 transition={{ duration: 6, repeat: Infinity }}
                 className="absolute w-72 h-72 bg-[#ef233c] rounded-full blur-[120px]"
              />
              <motion.div
                 animate={{ y: [-12, 12, -12] }}
                 transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                 className="relative z-10 flex items-center justify-center w-32 h-32 group-hover:scale-110 transition-transform duration-700"
              >
                 <div className="absolute inset-0 border-2 border-[#ef233c]/60 rounded-none rotate-45 backdrop-blur-md bg-white/5" />
                 <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute inset-2 border border-white/30 rounded-none" />
                 <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute inset-5 border border-white/10 rounded-none" />
              </motion.div>
              
              {/* Particles */}
              <motion.div animate={{ y: [0, -50], opacity: [0, 1, 0] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} className="absolute w-1.5 h-1.5 bg-white/70 rounded-full left-1/4 top-1/2" />
              <motion.div animate={{ y: [0, -70], opacity: [0, 1, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: 1.5 }} className="absolute w-1.5 h-1.5 bg-[#ef233c] rounded-full right-1/4 bottom-1/4" />
              <motion.div animate={{ y: [0, -40], opacity: [0, 1, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 2.5 }} className="absolute w-2 h-2 bg-white/40 rounded-full left-[45%] top-2/3" />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-center bg-transparent">
              <h3 className="font-['Inter'] text-2xl font-light text-white mb-3 tracking-tight">Content & Motion</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light max-w-lg">Producing premium assets, 3D visualizations, and motion design that breathe life into your brand narrative.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}