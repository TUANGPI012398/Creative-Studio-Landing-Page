import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { useState } from 'react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for reaching out! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', projectType: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#000000] text-white antialiased selection:bg-[#ef233c] selection:text-white relative overflow-x-hidden font-['Inter']">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left Side - Copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-2"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <span className="uppercase text-xs font-normal text-[#ef233c] tracking-widest">
                05. Get In Touch
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-light text-white tracking-tight mb-8">
              Ready to launch your{' '}
              <span 
                className="text-transparent bg-clip-text" 
                style={{ backgroundImage: 'linear-gradient(to right, #ef233c, #ff4d6d)' }}
              >
                vision?
              </span>
            </h2>
            <p className="text-xl text-zinc-400 mb-12 font-light leading-relaxed">
              Let's discuss your project and explore how we can help you build something extraordinary.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#ef233c]/10 flex items-center justify-center">
                  <span className="text-[#ef233c] font-semibold">24h</span>
                </div>
                <div>
                  <p className="font-semibold text-white">Quick Response</p>
                  <p className="text-sm text-zinc-500 font-light">We'll get back to you within 24 hours</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#ef233c]/10 flex items-center justify-center">
                  <span className="text-[#ef233c] font-semibold">NDA</span>
                </div>
                <div>
                  <p className="font-semibold text-white">Confidential</p>
                  <p className="text-sm text-zinc-500 font-light">Your ideas are safe with us</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder:text-zinc-600 focus:border-[#ef233c] focus:outline-none transition-colors font-light"
                />
              </div>

              <div>
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder:text-zinc-600 focus:border-[#ef233c] focus:outline-none transition-colors font-light"
                />
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Project Type / Budget (Optional)"
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder:text-zinc-600 focus:border-[#ef233c] focus:outline-none transition-colors font-light"
                />
              </div>

              <div>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder:text-zinc-600 focus:border-[#ef233c] focus:outline-none transition-colors resize-none font-light"
                />
              </div>

              <button
                type="submit"
                className="group w-full py-4 bg-[#ef233c] text-white rounded-none hover:bg-[#d41f35] transition-all hover:scale-[1.02] font-semibold text-sm tracking-wide"
              >
                <span className="flex items-center justify-center gap-2">
                  Start Conversation
                  <Send size={16} strokeWidth={1.5} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}