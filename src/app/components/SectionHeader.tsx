import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { FadeIn } from './FadeIn';

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

export function SectionHeader({ eyebrow, title, description, buttonText, onButtonClick }: SectionHeaderProps) {
  return (
    <FadeIn className="relative w-full mb-24 font-['Inter']">
      <div className="flex flex-col md:flex-row md:items-end w-full mb-0 relative gap-8 justify-between">
        <div className="flex flex-col max-w-3xl gap-[16px]">
          {/* Eyebrow */}
          <div className="flex items-center gap-[6px]">
            <span className="uppercase text-[12px] font-normal text-[#ef233c] tracking-widest leading-[16px]">
              {eyebrow}
            </span>
          </div>

          {/* Text container */}
          <div className="flex flex-col gap-[12px]">
            <h2 
              className="font-['Inter'] text-white tracking-tighter"
              style={{ fontSize: 'clamp(3rem, 6vw, 72px)', fontWeight: 300, lineHeight: '72px', letterSpacing: '-0.05em' }}
            >
              {title}
            </h2>
            <p className="text-[14px] text-zinc-400 font-light leading-[22.75px] max-w-xl">
              {description}
            </p>
          </div>
        </div>

        {buttonText && (
          <div className="flex items-center gap-4">
            <button 
              onClick={onButtonClick}
              className="group relative px-[12px] py-[12px] bg-[#000000] text-white rounded-none border border-white/5 transition-all hover:bg-white/5 text-[12px] font-normal flex items-center justify-center gap-[6px] min-w-[140px]"
            >
              {buttonText}
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </FadeIn>
  );
}