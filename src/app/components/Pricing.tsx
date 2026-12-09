import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const plans = [
  {
    name: 'Growth',
    price: '7,500',
    period: 'per month',
    description: 'Perfect for early-stage startups and small teams',
    features: [
      'One request at a time',
      '48-hour turnaround',
      'Unlimited revisions',
      'Brand & web design',
      'Pause or cancel anytime',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Scale',
    price: '15,000',
    period: 'per month',
    description: 'For growing companies with ongoing design needs',
    features: [
      'Two requests at a time',
      '24-hour turnaround',
      'Unlimited revisions',
      'All design services',
      'Strategy & art direction',
      'Dedicated Slack channel',
      'Pause or cancel anytime',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Custom',
    price: 'Let\'s talk',
    period: 'custom pricing',
    description: 'Enterprise solutions and white-label partnerships',
    features: [
      'Multiple concurrent projects',
      'Priority support',
      'Custom SLA',
      'Full-service production',
      'Dedicated team',
      'Flexible contracts',
    ],
    cta: 'Contact Us',
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 bg-[#000000] text-white antialiased selection:bg-[#ef233c] selection:text-white relative overflow-x-hidden font-['Inter']">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          eyebrow="04. Plans & Pricing"
          title={
            <>
              Simple, transparent{' '}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, #ef233c, #ff4d6d)' }}>
                Pricing
              </span>
            </>
          }
          description="Choose the plan that fits your needs. Upgrade, downgrade, or cancel anytime."
          buttonText="Compare Plans"
        />

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
              className={`relative p-[24px] border transition-all duration-500 rounded-none overflow-hidden group flex flex-col bg-[#0a0a0a] backdrop-blur-md shadow-none hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] ${
                plan.popular
                  ? 'border-[#ef233c]/50 scale-105 md:scale-110 hover:shadow-[0_0_30px_rgba(239,35,60,0.1)]'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${plan.popular ? 'from-[#ef233c]/10' : 'from-white/5'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

              {plan.popular && (
                <div className="absolute top-0 right-0 px-3 py-1 bg-[#ef233c] text-white text-[12px] font-normal tracking-widest uppercase rounded-none border border-transparent z-10 shadow-none">
                  Most Popular
                </div>
              )}

              <div className="relative z-10 flex-1 flex flex-col">
                <div className="mb-[24px]">
                  <h3 className="font-light tracking-tight mb-2 text-white text-[24px]">
                    {plan.name}
                  </h3>
                  <p className="text-[14px] text-zinc-400 mb-6 font-light leading-[22.75px]">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-2 text-white mb-1">
                    {plan.price !== "Let's talk" ? (
                      <>
                        <span className="text-[14px] text-zinc-500 font-light">$</span>
                        <span className="text-[48px] font-light tracking-tighter leading-[1]">
                          {plan.price}
                        </span>
                      </>
                    ) : (
                      <span className="text-[36px] font-light tracking-tighter leading-[1]">
                        {plan.price}
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-zinc-500 font-normal tracking-widest uppercase">
                    {plan.period}
                  </p>
                </div>

                <div className="w-full h-px bg-white/10 mb-[24px]" />

                <ul className="space-y-[16px] mb-[32px] flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check size={16} className="text-[#ef233c] flex-shrink-0 mt-1 opacity-80" strokeWidth={1.5} />
                      <span className="text-zinc-300 text-[14px] font-light leading-[22.75px]">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-[12px] px-[12px] flex items-center justify-center gap-[6px] transition-all text-[12px] tracking-wide font-normal rounded-none shadow-none ${
                    plan.popular
                      ? 'bg-[#000000] text-white border border-[#ef233c] hover:bg-[#ef233c]/10'
                      : 'bg-transparent text-white border border-white/10 hover:border-white/30'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-[12px] text-zinc-500 mt-[84px] font-normal">
          All plans include unlimited revisions and can be paused or canceled anytime
        </p>
      </div>
    </section>
  );
}