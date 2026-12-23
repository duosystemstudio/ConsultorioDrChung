import { UserCheck, FlaskConical, ClipboardPlus, ShieldAlert } from 'lucide-react';
import { HIGHLIGHTS } from '../data/clinicData';

const iconMap = {
  userCheck: UserCheck,
  flask: FlaskConical,
  clipboard: ClipboardPlus,
  shieldAlert: ShieldAlert,
};

export function FeatureStrip() {
  return (
    <section className="bg-[#F82454] text-white" aria-label="Pilares de atención">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = iconMap[item.iconName];
            return (
              <div
                key={item.id}
                className={`px-6 py-6 lg:py-3 text-center flex flex-col items-center ${
                  idx !== 0 ? 'lg:border-l lg:border-white/30' : ''
                } ${
                  idx >= 2 ? 'sm:border-t sm:border-white/20 lg:border-t-0' : ''
                } ${idx % 2 === 1 ? 'sm:border-l sm:border-white/20 lg:border-l-white/30' : ''}`}
              >
                <div className="mb-4 text-white">
                  <Icon className="h-10 w-10" strokeWidth={1.6} />
                </div>
                <h2 className="text-[17px] font-bold text-white mb-2.5 leading-snug">
                  {item.title}
                </h2>
                <p className="text-[13.5px] leading-[1.6] text-white/90 max-w-[260px]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
