import React from 'react';
import { TiltCard } from './TiltCard';

const CHAIR_CODING_URL =
  '/src/assets/images/ankita_chair_coding_studio_1798641719220.jpg';

interface HeroAnimatedReelProps {
  name: string;
  title: string;
  experienceYears: number;
}

export const HeroAnimatedReel: React.FC<HeroAnimatedReelProps> = ({
  name,
  title,
  experienceYears,
}) => {
  return (
    <div className="relative z-10 w-full max-w-[332px] sm:max-w-[372px]">
      {/* Soft, restrained studio backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-teal-500/15 via-transparent to-indigo-500/15 blur-2xl opacity-80"
      />

      <TiltCard
        maxTilt={6}
        glareOpacity={0.11}
        className="relative rounded-[1.5rem]"
      >
        <div className="executive-glass-frame shadow-2xl shadow-black/45">
          <div className="relative rounded-[1.42rem] bg-slate-900/95 backdrop-blur-xl p-2.5">
            {/* Uninterrupted 3:4 realistic office-chair coding scene with gentle living motion */}
            <div className="relative w-full aspect-[3/4] rounded-[1.08rem] overflow-hidden bg-slate-950 ring-1 ring-inset ring-white/10">
              <img
                src={CHAIR_CODING_URL}
                alt={`${name} seated in a modern studio chair coding Flutter apps`}
                className="animate-cinema-loop w-full h-full object-cover object-top select-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/35 to-transparent"
              />
            </div>

            {/* Minimal, crisp editorial footer strip */}
            <div className="mt-2.5 px-3 py-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-heading font-semibold text-sm text-white leading-tight truncate">
                  {name}
                </p>
                <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                  {title}
                </p>
              </div>
              <span className="text-[11px] font-mono text-teal-300 font-medium px-2.5 py-1 rounded-lg bg-teal-500/10 border border-teal-500/20 whitespace-nowrap shrink-0 tabular-nums">
                {experienceYears} Yrs Exp
              </span>
            </div>
          </div>
        </div>
      </TiltCard>
    </div>
  );
};
