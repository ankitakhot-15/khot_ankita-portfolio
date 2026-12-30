import React from 'react';
import {
  Smartphone,
  Flame,
  MapPin,
  CreditCard,
  Layers,
  Globe,
  Code2,
  FileText,
  Zap,
  Bell,
} from 'lucide-react';

const STACK_ITEMS = [
  { label: 'Flutter', icon: Smartphone },
  { label: 'Dart', icon: Code2 },
  { label: 'GetX State Management', icon: Zap },
  { label: 'Firebase & Firestore', icon: Flame },
  { label: 'Google Maps & Live GPS', icon: MapPin },
  { label: 'Razorpay Payments', icon: CreditCard },
  { label: 'REST API Integration', icon: Layers },
  { label: 'Android · iOS · Web', icon: Globe },
  { label: 'Push Notifications (FCM)', icon: Bell },
  { label: 'PDF Invoice Generation', icon: FileText },
];

export const TechMarquee: React.FC = () => {
  const repeated = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <div
      aria-label="Core technology stack"
      className="relative py-5 border-y border-slate-800/70 bg-slate-900/45 backdrop-blur-sm overflow-x-clip touch-pan-y select-none"
    >
      {/* Left and right soft fade masks */}
      <div
        aria-hidden="true"
        className="marquee-fade-left pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10"
      />
      <div
        aria-hidden="true"
        className="marquee-fade-right pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10"
      />

      <div className="marquee-track flex items-center gap-4 w-max">
        {repeated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-950/65 border border-slate-800/80 hover:border-teal-500/40 transition-colors shrink-0"
            >
              <Icon className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span className="text-xs font-mono font-medium text-slate-200 whitespace-nowrap">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
