import { ArrowRight, Sliders, Wifi, BatteryCharging, Bell, PlusCircle, Play, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SectionHeader } from './SectionHeader';

export function FeaturedCaseStudy() {
  return (
    <section className="bg-[#000000] text-white antialiased selection:bg-[#ef233c] selection:text-white relative overflow-x-hidden font-['Inter']">
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none" 
        style={{ background: 'radial-gradient(circle, rgba(239,35,60,0.05) 0%, rgba(0,0,0,0) 70%)' }}
      />

      <section className="relative z-20 w-full max-w-7xl mx-auto mt-24 mb-24 pt-10 px-6 pb-32 flex flex-col gap-8">
        <SectionHeader 
          eyebrow="01. Featured Case Study"
          title={
            <>
              Real{' '}
              <span 
                className="text-transparent bg-clip-text" 
                style={{ backgroundImage: 'linear-gradient(to right, #ef233c, #ff4d6d)' }}
              >
                Products
              </span>
            </>
          }
          description="A selected case study showcasing how we design and build scalable digital products, driven by performance, data, and real business impact."
          buttonText="View Case Study"
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:pt-0">
          
          {/* Left: main hero image (Phone Mockup) */}
          <div className="overflow-hidden flex h-full group border border-white/10 relative items-stretch bg-[#0a0a0a] rounded-none min-h-[600px] lg:min-h-0">
            
            {/* Ambient mock bg glow */}
            <div 
              className="absolute inset-0 z-0 pointer-events-none opacity-50" 
              style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 60%)' }}
            />

            <div className="flex w-full h-full relative items-center justify-center p-8 z-10">
              
              {/* Phone Frame */}
              <div className="border-[8px] overflow-hidden flex flex-col bg-[#000000] w-full h-[600px] max-w-[340px] border-[#1a1a1a] rounded-[2.5rem] ring-1 ring-white/10 relative shadow-none transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-[1.02]">
                
                {/* Status Bar */}
                <div className="flex z-20 bg-[#000000] w-full h-12 px-6 pb-2 items-end justify-between">
                  <span className="text-xs font-normal text-white tracking-widest">
                    9:41
                  </span>
                  <div className="flex gap-1.5 items-center text-white">
                    <Sliders className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <Wifi className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <BatteryCharging className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Header */}
                <div className="px-6 pt-2 pb-4 flex items-center justify-between z-10 bg-[#000000]">
                  <h1 className="text-xl text-white font-light tracking-tight">
                    Stats
                  </h1>
                  <div className="flex items-center gap-3">
                    <button className="text-gray-400 hover:text-white transition-colors">
                      <Bell className="w-5 h-5" strokeWidth={1.5} />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                      <PlusCircle className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto px-5 pb-[100px] hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  
                  {/* Chart Card */}
                  <div className="border border-white/5 bg-[#0a0a0a] rounded-none mb-6 p-6 relative shadow-none overflow-hidden backdrop-blur-md">
                    <div 
                      className="absolute top-0 right-0 w-full h-full rounded-none pointer-events-none" 
                      style={{ background: 'radial-gradient(circle at top right, rgba(239,35,60,0.05), transparent)' }}
                    />

                    <div className="flex z-10 mb-8 relative items-start justify-between">
                      <div>
                        <h2 className="text-sm font-normal text-white tracking-tight">New User</h2>
                        <p className="text-xs text-gray-500 mt-1">Last 6 months</p>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-2 h-2 rounded-none bg-red-500 animate-pulse shadow-none" />
                        <span className="text-xs text-gray-500">Overall 80%</span>
                      </div>
                    </div>

                    <div className="relative h-48 w-full pl-6">
                      {/* Y Axis lines */}
                      <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-600 font-normal pb-8 pt-2">
                        <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
                      </div>
                      <div className="absolute left-8 right-0 top-0 h-full flex flex-col justify-between pb-8 pt-4 pointer-events-none">
                        <div className="w-full h-px border-t border-dashed border-white/5" />
                        <div className="w-full h-px border-t border-dashed border-white/5" />
                        <div className="w-full h-px border-t border-dashed border-white/5" />
                        <div className="w-full h-px border-t border-dashed border-white/5" />
                      </div>

                      {/* Bars */}
                      <div className="flex justify-between items-end h-full pl-3 pb-8 relative z-10">
                        <div className="flex flex-col items-center gap-2 w-1/4 group cursor-pointer relative h-full justify-end">
                          <div className="w-8 bg-[#ef233c] rounded-none relative overflow-hidden group-hover:brightness-125 transition-all" style={{ height: '80%' }}>
                            <div className="absolute inset-0 opacity-20" style={{ background: 'linear-gradient(to bottom, white, transparent)' }} />
                          </div>
                          <span className="text-xs text-gray-500 whitespace-nowrap absolute -bottom-6">Install</span>
                        </div>

                        <div className="flex flex-col items-center gap-2 w-1/4 group cursor-pointer relative h-full justify-end">
                          <div className="w-8 bg-[#ef233c] opacity-70 rounded-none relative overflow-hidden group-hover:brightness-125 transition-all" style={{ height: '60%' }} />
                          <span className="text-xs text-gray-500 whitespace-nowrap absolute -bottom-6">Open</span>
                        </div>

                        <div className="flex flex-col items-center gap-2 w-1/4 group cursor-pointer relative h-full justify-end">
                          <div className="w-8 bg-[#ef233c] opacity-50 rounded-none relative overflow-hidden group-hover:brightness-125 transition-all" style={{ height: '70%' }} />
                          <span className="text-xs text-gray-500 whitespace-nowrap absolute -bottom-6">Sign Up</span>
                        </div>

                        <div className="flex flex-col items-center gap-2 w-1/4 group cursor-pointer relative h-full justify-end">
                          <div className="w-8 bg-[#ef233c] opacity-90 rounded-none relative overflow-hidden group-hover:brightness-125 transition-all" style={{ height: '90%' }} />
                          <span className="text-xs text-gray-500 whitespace-nowrap absolute -bottom-6">Home</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Top Content Card */}
                  <div className="border border-white/5 bg-[#0a0a0a] rounded-none p-6 relative shadow-none backdrop-blur-md">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h2 className="text-sm font-normal text-white tracking-tight">Top Content</h2>
                        <p className="text-xs text-gray-500 mt-1">Last 14 days</p>
                      </div>
                      <button className="px-3 py-1 rounded-none border border-white/10 bg-white/5 text-xs text-gray-300 hover:bg-white/10 transition-colors">
                        More
                      </button>
                    </div>

                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-xl font-light text-white tracking-tight">$6.295,29</span>
                      <span className="text-xs text-gray-600">Est. revenue</span>
                    </div>

                    <div className="space-y-5">
                      <div className="flex gap-4 items-start group cursor-pointer">
                        <div className="w-10 h-10 rounded-none overflow-hidden shrink-0 shadow-none ring-1 ring-white/5" style={{ background: 'linear-gradient(135deg, #fb923c, #ef4444, #9333ea)' }} />
                        <div className="flex-1 min-w-0 pt-0.5">
                          <div className="flex justify-between items-center mb-2">
                            <h3 className="text-xs font-normal text-white truncate">Asset Allocation</h3>
                            <span className="text-xs text-white">$ 157.49</span>
                          </div>
                          <div className="w-full h-1 bg-white/10 rounded-none overflow-hidden">
                            <div className="h-full rounded-none" style={{ width: '70%', background: 'linear-gradient(to right, #3b82f6, #8b5cf6)' }} />
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start group cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                        <div className="w-10 h-10 rounded-none overflow-hidden shrink-0 shadow-none ring-1 ring-white/5" style={{ background: 'linear-gradient(135deg, #60a5fa, #6366f1, #9333ea)' }} />
                        <div className="flex-1 min-w-0 pt-0.5">
                          <div className="flex justify-between items-center mb-2">
                            <h3 className="text-xs font-normal text-white truncate">Interactive Site</h3>
                            <span className="text-xs text-white">$ 84.20</span>
                          </div>
                          <div className="w-full h-1 bg-white/10 rounded-none overflow-hidden">
                            <div className="h-full rounded-none" style={{ width: '40%', background: 'linear-gradient(to right, #3b82f6, #6366f1)' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Fade for Mockup */}
                <div className="absolute bottom-0 left-0 w-full h-24 z-20 pointer-events-none" style={{ background: 'linear-gradient(to top, #000000, transparent)' }} />
              </div>

            </div>

            {/* Bottom-left meta info */}
            <div className="absolute left-0 bottom-0 w-full flex items-end justify-between bg-black/80 border-t border-white/5 px-6 py-5 backdrop-blur-xl z-20">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-normal uppercase tracking-widest text-[#ef233c]">
                  Featured Case Study
                </span>
                <span className="text-xl md:text-2xl font-light tracking-tight text-white">
                  Nexus Finance App
                </span>
              </div>
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs uppercase tracking-widest text-zinc-500 font-normal">
                  Total Users
                </span>
                <span className="text-[14px] font-light text-white tracking-tight">
                  2.4M+
                </span>
              </div>
            </div>
          </div>

          {/* Right: profile, stats & thumbnails */}
          <div className="flex flex-col h-full gap-6">
            
            {/* Profile card */}
            <div className="flex flex-col sm:flex-row border border-white/10 bg-[#0a0a0a] p-[24px] backdrop-blur-md gap-6 justify-between items-start sm:items-center rounded-none shadow-none">
              <div>
                <h1 className="text-xl md:text-2xl font-light tracking-tight text-white">
                  Creative Agency
                </h1>
                <p className="text-xs text-zinc-500 font-normal uppercase tracking-widest mt-1">
                  Digital Product Studio · est. 2012
                </p>
              </div>

              <div className="flex gap-6 text-[12px] font-normal text-zinc-400">
                <div className="flex flex-col sm:items-end">
                  <span className="text-xs uppercase tracking-widest text-zinc-600 font-normal">Projects</span>
                  <span className="mt-1 text-[14px] font-light text-white">142</span>
                </div>
                <div className="flex flex-col sm:items-end">
                  <span className="text-xs uppercase tracking-widest text-zinc-600 font-normal">Awards</span>
                  <span className="mt-1 text-[14px] font-light text-white">28</span>
                </div>
                <div className="flex flex-col sm:items-end">
                  <span className="text-xs uppercase tracking-widest text-zinc-600 font-normal">Offices</span>
                  <span className="mt-1 text-[14px] font-light text-white">4</span>
                </div>
              </div>
            </div>

            {/* Bio & socials grid */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="md:col-span-3 flex flex-col gap-6 bg-[#0a0a0a] border border-white/10 p-[24px] backdrop-blur-md justify-between rounded-none shadow-none">
                <p className="leading-[22.75px] text-[14px] text-zinc-400 font-light">
                  We craft digital experiences that merge art, technology, and
                  strategy. Our approach is rooted in rigorous design systems and
                  future-ready engineering to help brands thrive in the modern
                  economy.
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-2">
                  <button className="inline-flex hover:bg-[#ef233c] hover:border-[#ef233c] hover:text-white transition duration-300 text-[12px] font-normal uppercase tracking-widest text-white bg-[#000000] border border-white/5 py-[12px] px-[12px] gap-2 items-center rounded-none shadow-none">
                    <Play className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Agency Reel
                  </button>
                  <div className="flex items-center gap-2 text-xs text-zinc-500 font-normal uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 bg-[#ef233c] animate-pulse" />
                    Accepting Q3 Projects
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 flex flex-col gap-3 bg-[#0a0a0a] border border-white/10 p-[16px] backdrop-blur-md rounded-none shadow-none">
                <div className="flex flex-col gap-2 text-[12px] font-normal text-white">
                  <button className="flex items-center justify-between bg-black/40 border border-white/5 px-4 py-[10px] hover:bg-[#ef233c] hover:border-[#ef233c] transition group rounded-none shadow-none">
                    <span className="font-normal">LinkedIn</span>
                    <ArrowUpRight className="text-zinc-500 group-hover:text-white w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                  <button className="flex items-center justify-between bg-black/40 border border-white/5 px-4 py-[10px] hover:bg-[#ef233c] hover:border-[#ef233c] transition group rounded-none shadow-none">
                    <span className="font-normal">Behance</span>
                    <ArrowUpRight className="text-zinc-500 group-hover:text-white w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
                <button className="mt-auto w-full inline-flex hover:bg-[#d41f35] transition-colors duration-300 text-[12px] font-normal uppercase tracking-widest text-white bg-[#ef233c] py-[12px] px-[12px] items-center justify-center gap-2 rounded-none border border-transparent shadow-none">
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Latest work thumbnails */}
            <div className="flex flex-col flex-1 bg-[#0a0a0a] border border-white/10 p-[24px] backdrop-blur-md gap-4 min-h-[280px] rounded-none shadow-none">
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-1">
                <span className="text-[12px] font-normal uppercase tracking-widest text-[#ef233c]">
                  Recent Work
                </span>
                <button className="text-[12px] font-normal uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">
                  View All Projects
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {/* Card 1 */}
                <article className="group relative bg-[#000000] border border-white/5 overflow-hidden flex flex-col h-full min-h-[200px] cursor-pointer rounded-none shadow-none">
                  <img src="https://images.unsplash.com/photo-1629946832022-c327f74956e0?w=800&amp;q=80" alt="Dark abstract gradient" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-50 group-hover:opacity-30" loading="lazy" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)' }} />

                  <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <div className="bg-[#ef233c] w-8 h-8 flex items-center justify-center text-white rounded-none">
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="mt-auto relative p-5 z-10">
                    <h4 className="text-white font-light tracking-tight text-[14px] mb-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      Vertex AI
                    </h4>
                    <p className="text-[12px] font-normal text-zinc-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                      Brand Identity
                    </p>
                  </div>
                </article>

                {/* Card 2 */}
                <article className="group relative bg-[#000000] border border-white/5 overflow-hidden flex flex-col h-full min-h-[200px] cursor-pointer rounded-none shadow-none">
                  <img src="https://images.unsplash.com/photo-1724525647065-f948fc102e68?w=800&amp;q=80" alt="Abstract architectural forms" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-50 group-hover:opacity-30" loading="lazy" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)' }} />

                  <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <div className="bg-[#ef233c] w-8 h-8 flex items-center justify-center text-white rounded-none">
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="mt-auto relative p-5 z-10">
                    <h4 className="text-white font-light tracking-tight text-[14px] mb-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      Echo Platform
                    </h4>
                    <p className="text-[12px] font-normal text-zinc-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                      Product Design
                    </p>
                  </div>
                </article>
              </div>
            </div>

          </div>
        </div>
      </section>
    </section>
  );
}