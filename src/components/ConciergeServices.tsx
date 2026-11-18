import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  Car,
  Check,
  Compass,
  PlaneLanding,
  Ship,
  Utensils,
} from 'lucide-react';
import { CONCIERGE_SERVICES } from '../data/content';
import { ConciergeService } from '../types';

interface ConciergeServicesProps {
  onRequestConcierge: (inquiryLabel: string) => void;
}

const SERVICE_ICONS: Record<ConciergeService['icon'], typeof PlaneLanding> = {
  arrival: PlaneLanding,
  sea: Ship,
  stays: Building2,
  fleet: Car,
  experiences: Compass,
  dining: Utensils,
};

export default function ConciergeServices({ onRequestConcierge }: ConciergeServicesProps) {
  return (
    <section
      id="concierge"
      aria-labelledby="concierge-title"
      className="relative py-20 sm:py-32 bg-[#123B45] text-[#FAF7F0] overflow-hidden"
    >
      {/* Subtle atmospheric glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[620px] h-[420px] bg-[#3D95A5]/20 blur-[140px] rounded-full" />
      <div className="pointer-events-none absolute -bottom-32 right-1/5 w-[560px] h-[380px] bg-[#F4C95D]/10 blur-[150px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16"
        >
          <div className="max-w-3xl">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-[#F4C95D] block mb-3">
              One-Stop Travel Concierge
            </span>
            <h2
              id="concierge-title"
              className="font-semibold text-3xl sm:text-5xl lg:text-6xl text-[#FAF7F0] tracking-tight leading-[1.08]"
            >
              One Island Team.<br />Everything Coordinated.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#FAF7F0]/75 font-normal leading-relaxed max-w-2xl">
              Skip juggling separate drivers, boat counters, villa hosts, and guides. Tell us how you want your time in Lombok to feel — we align every transfer, stay, crossing, and reservation in one place.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onRequestConcierge('Full One-Stop Concierge Trip')}
              id="concierge-header-cta"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F4C95D] hover:bg-[#E5BC50] active:scale-[0.98] text-[#123B45] text-xs font-bold uppercase tracking-[0.14em] px-7 py-3.5 rounded-full shadow-[0_6px_20px_rgba(244,201,93,0.3)] transition-all duration-200 cursor-pointer"
            >
              <span>Request Custom Concierge</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        {/* 6 Integrated Concierge Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {CONCIERGE_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];

            return (
              <motion.div
                key={service.id}
                id={`concierge-card-${service.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between liquid-glass-dark-standard refraction-highlight rounded-3xl p-6 sm:p-7 border border-white/10 hover:border-[#F4C95D]/35 transition-all duration-300"
              >
                <div>
                  {/* Top row: number + icon */}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F4C95D]">
                      {service.number} · {service.category}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-white/8 border border-white/12 flex items-center justify-center text-[#F4C95D] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#FAF7F0]/75 leading-relaxed">
                    {service.summary}
                  </p>

                  {/* Bullet items */}
                  <ul className="mt-5 pt-5 border-t border-white/10 space-y-2.5">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#FAF7F0]/85 leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-[#F4C95D] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action */}
                <div className="mt-6 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onRequestConcierge(service.inquiryLabel)}
                    id={`btn-concierge-${service.id}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4C95D] hover:text-white transition-colors cursor-pointer group/btn"
                  >
                    <span>Arrange this with us</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Integrated Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 rounded-3xl liquid-glass-dark-elevated refraction-highlight border border-white/15 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#F4C95D] mb-2">
              Integrated From Door To Door
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Need a single day driver, or your entire Lombok &amp; Gili stay?
            </h3>
            <p className="mt-2 text-sm sm:text-[15px] text-[#FAF7F0]/75 leading-relaxed">
              Combine an airport transfer, Bali fast boat, beachfront resort, private chauffeur, and surf or Rinjani guides into one coherent plan — with one local point of contact on WhatsApp before and during your trip.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onRequestConcierge('Full One-Stop Concierge Trip')}
            id="concierge-bottom-cta"
            className="shrink-0 w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-[#FAF7F0] hover:bg-[#F4C95D] text-[#123B45] text-xs font-bold uppercase tracking-[0.14em] px-7 py-3.5 rounded-full transition-colors duration-200 cursor-pointer shadow-sm"
          >
            <span>Build Your Trip Plan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
