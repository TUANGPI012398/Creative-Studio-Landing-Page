import { motion } from 'motion/react';

export function TrustStrip() {
  const brands = [
    'Adobe', 'Stripe', 'Shopify', 'Notion', 'Figma', 'Linear', 'Vercel', 'GitHub',
    'Adobe', 'Stripe', 'Shopify', 'Notion', 'Figma', 'Linear', 'Vercel', 'GitHub'
  ];

  return (
    <section className="py-16 border-y border-white/5 overflow-hidden bg-black">
      <div className="flex items-center gap-12">
        <motion.div
          className="flex gap-12 items-center whitespace-nowrap"
          animate={{
            x: [0, -1600],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {brands.map((brand, index) => (
            <div
              key={index}
              className="text-2xl font-['Inter'] text-zinc-700 hover:text-zinc-500 transition-colors cursor-default"
              style={{ fontWeight: 600 }}
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
