import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const testimonials = [
  {
    quote: "Working with this team transformed our entire brand. The attention to detail and creative vision exceeded every expectation.",
    author: "Sarah Chen",
    role: "CEO",
    company: "TechFlow",
    featured: true,
  },
  {
    quote: "Exceptional work from start to finish. Our new website increased conversions by 300% in the first month.",
    author: "Michael Torres",
    role: "Head of Marketing",
    company: "GrowthLab",
    featured: false,
  },
  {
    quote: "The design subscription model is a game-changer. Fast iterations, consistent quality, and always responsive.",
    author: "Emily Johnson",
    role: "Product Lead",
    company: "Startup Inc",
    featured: false,
  },
  {
    quote: "From concept to launch in record time. The team's expertise in both design and strategy was invaluable.",
    author: "David Kim",
    role: "Founder",
    company: "Innovate Co",
    featured: false,
  },
  {
    quote: "Best creative partner we've worked with. They understand business goals and translate them into beautiful design.",
    author: "Lisa Anderson",
    role: "VP Product",
    company: "ScaleUp",
    featured: false,
  },
  {
    quote: "The quality of work speaks for itself. Every deliverable was pixel-perfect and strategically sound.",
    author: "James Wilson",
    role: "Creative Director",
    company: "BrandCo",
    featured: false,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-[#000000] text-white antialiased selection:bg-[#ef233c] selection:text-white relative overflow-x-hidden font-['Inter']">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          eyebrow="03. Testimonials"
          title={
            <>
              Loved by{' '}
              <span 
                className="text-transparent bg-clip-text" 
                style={{ backgroundImage: 'linear-gradient(to right, #ef233c, #ff4d6d)' }}
              >
                Builders
              </span>
            </>
          }
          description="Join hundreds of teams who trust us with their most important projects and digital experiences."
        />

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
              className={`p-8 border border-white/10 hover:border-white/20 transition-all duration-500 rounded-none bg-zinc-900/20 group relative overflow-hidden flex flex-col hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] ${
                testimonial.featured ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#ef233c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative z-10 flex flex-col h-full">
                {testimonial.featured ? (
                  <Quote size={32} strokeWidth={1.5} className="text-[#ef233c] mb-6 opacity-80" />
                ) : (
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="text-[#ef233c] fill-[#ef233c] opacity-80" />
                    ))}
                  </div>
                )}
                
                <p className="text-lg text-zinc-300 mb-8 leading-relaxed font-light flex-1">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/5">
                  <div className="w-10 h-10 rounded-none bg-white/5 flex items-center justify-center font-['Inter'] text-sm border border-white/10 text-white font-light uppercase tracking-widest backdrop-blur-md group-hover:border-white/20 transition-colors">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-['Inter'] text-sm font-light text-white tracking-wide">
                      {testimonial.author}
                    </p>
                    <p className="text-xs text-zinc-500 font-light mt-1 tracking-wide uppercase">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}