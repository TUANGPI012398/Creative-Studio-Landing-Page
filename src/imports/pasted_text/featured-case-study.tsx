import React from "react";

export default function FeaturedCaseStudy() {
  const html = `<section class="bg-[#000000] text-white antialiased selection:bg-[#ef233c] selection:text-white min-h-screen relative overflow-x-hidden" style="font-family: 'Inter', sans-serif;">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&amp;display=swap" rel="stylesheet">

<div class="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none" style="background: radial-gradient(circle, rgba(239,35,60,0.05) 0%, rgba(0,0,0,0) 70%);"></div>

<section class="relative z-20 w-full max-w-7xl mx-auto mt-24 mb-24 pt-10 px-6 pb-32 flex flex-col gap-8">
    
    <!-- Section Header -->
    <div class="relative w-full">
      <div class="flex flex-col md:flex-row md:items-end w-full mb-12 relative gap-8 justify-between">
        
        <div class="flex flex-col max-w-3xl gap-6">
          <!-- Eyebrow -->
          <div class="flex items-center gap-3">
            <span class="uppercase text-xs font-normal text-[#ef233c] tracking-widest">
              01. Featured Case Study
            </span>
          </div>

          <!-- Text container -->
          <div class="flex flex-col gap-6">
            <h2 class="text-5xl md:text-6xl font-normal text-white tracking-tighter">
              Real
              <span class="text-transparent bg-clip-text" style="background-image: linear-gradient(to right, #ef233c, #ff4d6d);">
                Products
              </span>
            </h2>

            <p class="leading-relaxed text-lg font-light text-gray-400 max-w-xl">
              A selected case study showcasing how we design and build
              scalable digital products, driven by performance, data, and real
              business impact.
            </p>
          </div>
        </div>

        <!-- Call to action button -->
        <button class="group flex min-w-[180px] transition-transform active:scale-95 cursor-pointer outline-none w-auto h-12 pr-6 pl-6 relative items-center justify-center border border-white/10 hover:border-white/20 bg-white/5 overflow-hidden" type="button">
          <!-- Glow Hover Layer -->
          <div class="pointer-events-none transition-opacity ease-in-out duration-700 group-hover:opacity-100 opacity-0 absolute inset-0" style="background: radial-gradient(60% 50% at 50% 100%, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%);"></div>
          
          <!-- Content Layer -->
          <div class="relative z-20 flex items-center justify-center gap-2">
            <span class="m-0 p-0 text-sm font-normal text-white tracking-wide">
              View Case Study
            </span>
            <iconify-icon icon="solar:arrow-right-linear" class="transition-transform duration-300 group-hover:translate-x-1" style="stroke-width: 1.5;"></iconify-icon>
          </div>
        </button>

        <!-- Bottom separator line -->
        <div class="pointer-events-none absolute left-0 right-0 -bottom-6 h-px" style="background: linear-gradient(to right, transparent, rgba(255,255,255,0.15), transparent);"></div>
      </div>
    </div>

    <!-- Bento Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:pt-0">
      
      <!-- Left: main hero image (Phone Mockup) -->
      <div class="overflow-hidden flex h-full group border border-white/10 relative items-stretch bg-zinc-900/20 min-h-[600px] lg:min-h-0">
        
        <!-- Ambient mock bg glow -->
        <div class="absolute inset-0 z-0 pointer-events-none opacity-50" style="background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 60%);"></div>

        <div class="flex w-full h-full relative items-center justify-center p-8 z-10">
          
          <!-- Phone Frame -->
          <div class="border-[8px] overflow-hidden flex flex-col bg-[#050505] w-full h-[600px] max-w-[340px] border-[#1a1a1a] rounded-[2.5rem] ring-1 ring-white/10 relative shadow-2xl transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-[1.02]">
            
            <!-- Status Bar -->
            <div class="flex z-20 bg-[#050505] w-full h-12 px-6 pb-2 items-end justify-between">
              <span class="text-xs font-normal text-white tracking-widest">
                9:41
              </span>
              <div class="flex gap-1.5 items-center text-white">
                <iconify-icon icon="solar:tuning-square-2-linear" style="stroke-width: 1.5; font-size: 14px;"></iconify-icon>
                <iconify-icon icon="solar:wi-fi-linear" style="stroke-width: 1.5; font-size: 14px;"></iconify-icon>
                <iconify-icon icon="solar:battery-charge-linear" style="stroke-width: 1.5; font-size: 16px;"></iconify-icon>
              </div>
            </div>

            <!-- Header -->
            <div class="px-6 pt-2 pb-4 flex items-center justify-between z-10 bg-[#050505]">
              <h1 class="text-xl text-white font-light tracking-tight">
                Stats
              </h1>
              <div class="flex items-center gap-3">
                <button class="text-gray-400 hover:text-white transition-colors">
                  <iconify-icon icon="solar:bell-linear" style="stroke-width: 1.5; font-size: 20px;"></iconify-icon>
                </button>
                <button class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                  <iconify-icon icon="solar:add-circle-linear" style="stroke-width: 1.5; font-size: 18px;"></iconify-icon>
                </button>
              </div>
            </div>

            <!-- Scrollable Content -->
            <div class="flex-1 overflow-y-auto px-5 pb-[100px] hide-scrollbar" style="scrollbar-width: none; -ms-overflow-style: none;">
              
              <!-- Chart Card -->
              <div class="border border-white/5 bg-[#101014] rounded-2xl mb-6 p-5 relative shadow-lg overflow-hidden">
                <div class="absolute top-0 right-0 w-full h-full rounded-2xl pointer-events-none" style="background: radial-gradient(circle at top right, rgba(239,35,60,0.05), transparent);"></div>

                <div class="flex z-10 mb-8 relative items-start justify-between">
                  <div>
                    <h2 class="text-base font-normal text-white tracking-tight">New User</h2>
                    <p class="text-xs text-gray-500 mt-1">Last 6 months</p>
                  </div>
                  <div class="flex items-center gap-2 mt-1">
                    <div class="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
                    <span class="text-xs text-gray-500">Overall 80%</span>
                  </div>
                </div>

                <div class="relative h-48 w-full pl-6">
                  <!-- Y Axis lines -->
                  <div class="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-600 font-normal pb-8 pt-2">
                    <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
                  </div>
                  <div class="absolute left-8 right-0 top-0 h-full flex flex-col justify-between pb-8 pt-4 pointer-events-none">
                    <div class="w-full h-px border-t border-dashed border-white/5"></div>
                    <div class="w-full h-px border-t border-dashed border-white/5"></div>
                    <div class="w-full h-px border-t border-dashed border-white/5"></div>
                    <div class="w-full h-px border-t border-dashed border-white/5"></div>
                  </div>

                  <!-- Bars -->
                  <div class="flex justify-between items-end h-full pl-3 pb-8 relative z-10">
                    <div class="flex flex-col items-center gap-2 w-1/4 group cursor-pointer relative h-full justify-end">
                      <div class="w-8 bg-[#ef233c] rounded-t-sm relative overflow-hidden group-hover:brightness-125 transition-all" style="height: 80%;">
                        <div class="absolute inset-0 opacity-20" style="background: linear-gradient(to bottom, white, transparent);"></div>
                      </div>
                      <span class="text-xs text-gray-500 whitespace-nowrap absolute -bottom-6">Install</span>
                    </div>

                    <div class="flex flex-col items-center gap-2 w-1/4 group cursor-pointer relative h-full justify-end">
                      <div class="w-8 bg-[#ef233c] opacity-70 rounded-t-sm relative overflow-hidden group-hover:brightness-125 transition-all" style="height: 60%;"></div>
                      <span class="text-xs text-gray-500 whitespace-nowrap absolute -bottom-6">Open</span>
                    </div>

                    <div class="flex flex-col items-center gap-2 w-1/4 group cursor-pointer relative h-full justify-end">
                      <div class="w-8 bg-[#ef233c] opacity-50 rounded-t-sm relative overflow-hidden group-hover:brightness-125 transition-all" style="height: 70%;"></div>
                      <span class="text-xs text-gray-500 whitespace-nowrap absolute -bottom-6">Sign Up</span>
                    </div>

                    <div class="flex flex-col items-center gap-2 w-1/4 group cursor-pointer relative h-full justify-end">
                      <div class="w-8 bg-[#ef233c] opacity-90 rounded-t-sm relative overflow-hidden group-hover:brightness-125 transition-all" style="height: 90%;"></div>
                      <span class="text-xs text-gray-500 whitespace-nowrap absolute -bottom-6">Home</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Top Content Card -->
              <div class="border border-white/5 bg-[#101014] rounded-2xl p-5 relative">
                <div class="flex justify-between items-start mb-6">
                  <div>
                    <h2 class="text-sm font-normal text-white tracking-tight">Top Content</h2>
                    <p class="text-xs text-gray-500 mt-1">Last 14 days</p>
                  </div>
                  <button class="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-gray-300 hover:bg-white/10 transition-colors">
                    More
                  </button>
                </div>

                <div class="flex items-baseline gap-2 mb-6">
                  <span class="text-xl font-light text-white tracking-tight">$6.295,29</span>
                  <span class="text-xs text-gray-600">Est. revenue</span>
                </div>

                <div class="space-y-5">
                  <div class="flex gap-4 items-start group cursor-pointer">
                    <div class="w-10 h-10 rounded-lg overflow-hidden shrink-0 shadow-lg ring-1 ring-white/5" style="background: linear-gradient(135deg, #fb923c, #ef4444, #9333ea);"></div>
                    <div class="flex-1 min-w-0 pt-0.5">
                      <div class="flex justify-between items-center mb-2">
                        <h3 class="text-xs font-normal text-white truncate">Asset Allocation</h3>
                        <span class="text-xs text-white">$ 157.49</span>
                      </div>
                      <div class="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                        <div class="h-full rounded-full" style="width: 70%; background: linear-gradient(to right, #3b82f6, #8b5cf6);"></div>
                      </div>
                    </div>
                  </div>

                  <div class="flex gap-4 items-start group cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                    <div class="w-10 h-10 rounded-lg overflow-hidden shrink-0 shadow-lg ring-1 ring-white/5" style="background: linear-gradient(135deg, #60a5fa, #6366f1, #9333ea);"></div>
                    <div class="flex-1 min-w-0 pt-0.5">
                      <div class="flex justify-between items-center mb-2">
                        <h3 class="text-xs font-normal text-white truncate">Interactive Site</h3>
                        <span class="text-xs text-white">$ 84.20</span>
                      </div>
                      <div class="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                        <div class="h-full rounded-full" style="width: 40%; background: linear-gradient(to right, #3b82f6, #6366f1);"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bottom Fade for Mockup -->
            <div class="absolute bottom-0 left-0 w-full h-24 z-20 pointer-events-none" style="background: linear-gradient(to top, #050505, transparent);"></div>
          </div>

        </div>

        <!-- Bottom-left meta info -->
        <div class="absolute left-0 bottom-0 w-full flex items-end justify-between bg-black/80 border-t border-white/5 px-6 py-5 backdrop-blur-xl z-20">
          <div class="flex flex-col gap-1">
            <span class="text-xs font-normal uppercase tracking-widest text-[#ef233c]">
              Featured Case Study
            </span>
            <span class="text-xl md:text-2xl font-normal tracking-tight text-white">
              Nexus Finance App
            </span>
          </div>
          <div class="hidden sm:flex flex-col text-right">
            <span class="text-xs uppercase tracking-widest text-zinc-500">
              Total Users
            </span>
            <span class="text-base font-normal text-white tracking-tight">
              2.4M+
            </span>
          </div>
        </div>
      </div>

      <!-- Right: profile, stats & thumbnails -->
      <div class="flex flex-col h-full gap-6">
        
        <!-- Profile card -->
        <div class="flex flex-col sm:flex-row border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md gap-6 justify-between items-start sm:items-center">
          <div>
            <h1 class="text-xl md:text-2xl font-normal tracking-tight text-white">
              Creative Agency
            </h1>
            <p class="text-xs text-zinc-500 uppercase tracking-widest mt-1">
              Digital Product Studio · est. 2012
            </p>
          </div>

          <div class="flex gap-6 text-xs text-zinc-400">
            <div class="flex flex-col sm:items-end">
              <span class="text-xs uppercase tracking-widest text-zinc-600 font-normal">Projects</span>
              <span class="mt-1 text-sm font-normal text-white">142</span>
            </div>
            <div class="flex flex-col sm:items-end">
              <span class="text-xs uppercase tracking-widest text-zinc-600 font-normal">Awards</span>
              <span class="mt-1 text-sm font-normal text-white">28</span>
            </div>
            <div class="flex flex-col sm:items-end">
              <span class="text-xs uppercase tracking-widest text-zinc-600 font-normal">Offices</span>
              <span class="mt-1 text-sm font-normal text-white">4</span>
            </div>
          </div>
        </div>

        <!-- Bio & socials grid -->
        <div class="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div class="md:col-span-3 flex flex-col gap-6 bg-white/[0.02] border border-white/10 p-6 backdrop-blur-md justify-between">
            <p class="leading-relaxed text-sm text-zinc-400 font-light">
              We craft digital experiences that merge art, technology, and
              strategy. Our approach is rooted in rigorous design systems and
              future-ready engineering to help brands thrive in the modern
              economy.
            </p>
            <div class="flex flex-wrap items-center gap-4 mt-2">
              <button class="inline-flex hover:bg-[#ef233c] hover:border-[#ef233c] hover:text-white transition duration-300 text-xs font-normal uppercase tracking-widest text-white bg-white/5 border border-white/10 py-2 px-4 gap-2 items-center">
                <iconify-icon icon="solar:play-linear" style="stroke-width: 1.5;"></iconify-icon>
                Agency Reel
              </button>
              <div class="flex items-center gap-2 text-xs text-zinc-500 font-normal uppercase tracking-widest">
                <span class="w-1.5 h-1.5 bg-[#ef233c] animate-pulse"></span>
                Accepting Q3 Projects
              </div>
            </div>
          </div>

          <div class="md:col-span-2 flex flex-col gap-3 bg-white/[0.02] border border-white/10 p-4 backdrop-blur-md">
            <div class="flex flex-col gap-2 text-xs text-white">
              <button class="flex items-center justify-between bg-black/40 border border-white/5 px-4 py-3 hover:bg-[#ef233c] hover:border-[#ef233c] transition group">
                <span class="font-normal">LinkedIn</span>
                <iconify-icon icon="solar:arrow-right-up-linear" class="text-zinc-500 group-hover:text-white" style="stroke-width: 1.5; font-size: 14px;"></iconify-icon>
              </button>
              <button class="flex items-center justify-between bg-black/40 border border-white/5 px-4 py-3 hover:bg-[#ef233c] hover:border-[#ef233c] transition group">
                <span class="font-normal">Behance</span>
                <iconify-icon icon="solar:arrow-right-up-linear" class="text-zinc-500 group-hover:text-white" style="stroke-width: 1.5; font-size: 14px;"></iconify-icon>
              </button>
            </div>
            <button class="mt-auto w-full inline-flex hover:bg-white hover:text-black transition-colors duration-300 text-xs font-normal uppercase tracking-widest text-white bg-[#ef233c] py-3 px-4 items-center justify-center gap-2">
              <span>Start a Project</span>
              <iconify-icon icon="solar:arrow-right-linear" style="stroke-width: 1.5; font-size: 14px;"></iconify-icon>
            </button>
          </div>
        </div>

        <!-- Latest work thumbnails -->
        <div class="flex flex-col flex-1 bg-white/[0.02] border border-white/10 p-5 backdrop-blur-md gap-4 min-h-[280px]">
          <div class="flex items-center justify-between border-b border-white/5 pb-3 mb-1">
            <span class="text-xs font-normal uppercase tracking-widest text-[#ef233c]">
              Recent Work
            </span>
            <button class="text-xs font-normal uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">
              View All Projects
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            <!-- Card 1 -->
            <article class="group relative bg-[#0a0a0a] border border-white/5 overflow-hidden flex flex-col h-full min-h-[200px] cursor-pointer">
              <img src="https://images.unsplash.com/photo-1629946832022-c327f74956e0?w=800&amp;q=80" alt="Dark abstract gradient" class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-50 group-hover:opacity-30" loading="lazy">
              <div class="absolute inset-0" style="background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);"></div>

              <div class="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <div class="bg-[#ef233c] w-8 h-8 flex items-center justify-center text-white">
                  <iconify-icon icon="solar:arrow-right-up-linear" style="stroke-width: 1.5; font-size: 16px;"></iconify-icon>
                </div>
              </div>

              <div class="mt-auto relative p-5 z-10">
                <h4 class="text-white font-normal tracking-tight text-base mb-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  Vertex AI
                </h4>
                <p class="text-xs text-zinc-400 uppercase tracking-widest font-normal opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                  Brand Identity
                </p>
              </div>
            </article>

            <!-- Card 2 -->
            <article class="group relative bg-[#0a0a0a] border border-white/5 overflow-hidden flex flex-col h-full min-h-[200px] cursor-pointer">
              <img src="https://images.unsplash.com/photo-1724525647065-f948fc102e68?w=800&amp;q=80" alt="Abstract architectural forms" class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-50 group-hover:opacity-30" loading="lazy">
              <div class="absolute inset-0" style="background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);"></div>

              <div class="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <div class="bg-[#ef233c] w-8 h-8 flex items-center justify-center text-white">
                  <iconify-icon icon="solar:arrow-right-up-linear" style="stroke-width: 1.5; font-size: 16px;"></iconify-icon>
                </div>
              </div>

              <div class="mt-auto relative p-5 z-10">
                <h4 class="text-white font-normal tracking-tight text-base mb-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  Echo Platform
                </h4>
                <p class="text-xs text-zinc-400 uppercase tracking-widest font-normal opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                  Product Design
                </p>
              </div>
            </article>
          </div>
        </div>

      </div>
    </div>
  </section>

<script src="https://cdn.tailwindcss.com"></script>
<script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"></script>
</section>`;

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
