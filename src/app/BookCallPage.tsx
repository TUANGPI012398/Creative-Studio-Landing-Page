import { motion, useScroll, useTransform } from 'motion/react';
import { Calendar, Clock, Video, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { MotionBackground } from './components/MotionBackground';

export function BookCallPage() {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 1000], [1, 1.05]);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const dates = [
    { day: 'Mon', date: 14 },
    { day: 'Tue', date: 15 },
    { day: 'Wed', date: 16 },
    { day: 'Thu', date: 17 },
    { day: 'Fri', date: 18 },
  ];

  const times = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  return (
    <div className="bg-[#000000] text-white font-['Inter'] min-h-screen pt-24 pb-20">
      <section className="relative px-6 py-24 overflow-hidden">
        {/* Subtle background element */}
        <motion.div className="absolute inset-0 z-0 pointer-events-none opacity-30 mix-blend-screen origin-top" style={{ scale }}>
          <MotionBackground />
        </motion.div>
        
        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Side: Information */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0a0a0a] border border-white/10 mb-8 backdrop-blur-md">
                <span className="text-[12px] font-normal text-[#ef233c] tracking-widest uppercase">Strategy Session</span>
              </div>
              <h1
                className="font-['Inter'] mb-6 tracking-tighter"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 56px)', fontWeight: 300, lineHeight: '1', letterSpacing: '-0.05em' }}
              >
                Let's discuss your <br />
                <span className="text-[#ef233c]">vision</span>
              </h1>
              <p className="text-[14px] font-light text-zinc-400 mb-12 leading-[22.75px] max-w-md">
                Book a 30-minute discovery call to explore how our design engineering capabilities can scale your business. No pressure, just a strategic conversation.
              </p>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#ef233c]">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h3 className="text-white font-light text-lg mb-1">30 Minutes</h3>
                    <p className="text-sm text-zinc-500 font-light">Focused discussion on your immediate needs and long-term goals.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#ef233c]">
                    <Video size={18} />
                  </div>
                  <div>
                    <h3 className="text-white font-light text-lg mb-1">Google Meet</h3>
                    <p className="text-sm text-zinc-500 font-light">A link will be provided in your confirmation email.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#ef233c]">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <h3 className="text-white font-light text-lg mb-1">Who you'll meet</h3>
                    <p className="text-sm text-zinc-500 font-light">You'll be speaking directly with our lead design engineer.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Booking UI */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="bg-[#050505] border border-white/10 relative p-8 md:p-10 shadow-2xl hover:scale-[1.01] hover:shadow-[0_0_40px_rgba(239,35,60,0.05)] transition-all duration-500"
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#ef233c]/50 -translate-x-[1px] -translate-y-[1px]"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#ef233c]/50 translate-x-[1px] -translate-y-[1px]"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#ef233c]/50 -translate-x-[1px] translate-y-[1px]"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#ef233c]/50 translate-x-[1px] translate-y-[1px]"></div>

              {step === 1 && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
                    <h2 className="text-xl font-light text-white tracking-tight">Select a Time</h2>
                    <div className="flex items-center gap-2 text-zinc-500 text-sm">
                      <button className="hover:text-white transition-colors p-1"><ChevronLeft size={16} /></button>
                      <span className="font-light">December 2026</span>
                      <button className="hover:text-white transition-colors p-1"><ChevronRight size={16} /></button>
                    </div>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-5 gap-2 mb-8">
                    {dates.map((d) => (
                      <button
                        key={d.date}
                        onClick={() => setSelectedDate(d.date)}
                        className={`py-4 flex flex-col items-center gap-1 border transition-all duration-800 ${
                          selectedDate === d.date
                            ? 'bg-[#ef233c] border-[#ef233c] text-white'
                            : 'bg-white/5 border-white/10 text-zinc-400 hover:border-white/30 hover:bg-white/10'
                        }`}
                      >
                        <span className="text-[10px] uppercase tracking-widest">{d.day}</span>
                        <span className="text-lg font-light">{d.date}</span>
                      </button>
                    ))}
                  </div>

                  {/* Times */}
                  {selectedDate && (
                    <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                      <p className="text-sm font-light text-zinc-500 mb-4">Available times for Oct {selectedDate}</p>
                      <div className="grid grid-cols-2 gap-3 mb-8">
                        {times.map((t) => (
                          <button
                            key={t}
                            onClick={() => setSelectedTime(t)}
                            className={`py-3 px-4 border text-sm font-light transition-all duration-300 ${
                              selectedTime === t
                                ? 'bg-white text-black border-white'
                                : 'bg-transparent border-white/20 text-white hover:border-[#ef233c] hover:text-[#ef233c]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    disabled={!selectedDate || !selectedTime}
                    onClick={() => setStep(2)}
                    className="w-full py-4 bg-[#ef233c] text-white disabled:opacity-50 disabled:bg-white/5 disabled:text-zinc-500 disabled:cursor-not-allowed transition-all font-normal text-sm tracking-wide flex items-center justify-center gap-2"
                  >
                    Continue
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/5">
                    <button onClick={() => setStep(1)} className="text-zinc-500 hover:text-white transition-colors">
                      <ChevronLeft size={20} />
                    </button>
                    <div>
                      <h2 className="text-xl font-light text-white tracking-tight">Your Details</h2>
                      <p className="text-xs text-zinc-500 font-light mt-1">Oct {selectedDate}, 2024 at {selectedTime}</p>
                    </div>
                  </div>

                  <form onSubmit={handleBookingSubmit} className="space-y-5">
                    <div>
                      <label className="block text-xs font-light text-zinc-400 mb-2 uppercase tracking-widest">Full Name</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-zinc-600 focus:border-[#ef233c] focus:outline-none transition-colors font-light text-sm"
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-light text-zinc-400 mb-2 uppercase tracking-widest">Email Address</label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-zinc-600 focus:border-[#ef233c] focus:outline-none transition-colors font-light text-sm"
                        placeholder="jane@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-light text-zinc-400 mb-2 uppercase tracking-widest">Company / Website</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-zinc-600 focus:border-[#ef233c] focus:outline-none transition-colors font-light text-sm"
                        placeholder="https://"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-light text-zinc-400 mb-2 uppercase tracking-widest">Topic of Discussion</label>
                      <textarea
                        required
                        rows={3}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-zinc-600 focus:border-[#ef233c] focus:outline-none transition-colors font-light text-sm resize-none"
                        placeholder="Briefly describe what you'd like to discuss..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#ef233c] text-white hover:bg-[#d41f35] transition-all font-normal text-sm tracking-wide mt-4"
                    >
                      Confirm Booking
                    </button>
                  </form>
                </div>
              )}

              {step === 3 && (
                <div className="animate-in fade-in zoom-in-95 duration-500 flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#ef233c]/10 flex items-center justify-center text-[#ef233c] mb-6">
                    <CheckCircle2 size={32} />
                  </div>
                  <h2 className="text-2xl font-light text-white tracking-tight mb-2">Booking Confirmed</h2>
                  <p className="text-sm font-light text-zinc-400 mb-8 max-w-[250px]">
                    We've sent a calendar invitation to your email with the Google Meet link.
                  </p>
                  
                  <div className="w-full p-4 bg-white/5 border border-white/10 text-left mb-8">
                    <p className="text-xs text-zinc-500 font-light uppercase tracking-widest mb-1">Scheduled for</p>
                    <p className="text-sm text-white font-light">October {selectedDate}, 2024</p>
                    <p className="text-sm text-white font-light">{selectedTime} (30 mins)</p>
                  </div>

                  <button
                    onClick={() => {
                      setStep(1);
                      setSelectedDate(null);
                      setSelectedTime(null);
                    }}
                    className="text-sm text-zinc-500 hover:text-white transition-colors underline underline-offset-4"
                  >
                    Book another call
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}