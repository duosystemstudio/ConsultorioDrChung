import {
  Stethoscope,
  Activity,
  Microscope,
  ScanLine,
  ShieldPlus,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/clinicData';
import { SectionDivider } from './BrandMark';

const serviceIcons = {
  stethoscope: Stethoscope,
  activity: Activity,
  microscope: Microscope,
  scan: ScanLine,
  shield: ShieldPlus,
  heart: HeartHandshake,
};

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
  onBookService: (serviceId: string) => void;
}

export function ServicesSection({ onSelectService, onBookService }: ServicesSectionProps) {
  return (
    <section id="servicios" className="bg-[#F7F8FA] py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[30px] sm:text-[34px] font-bold text-[#1F3344] tracking-tight">
            Nuestros servicios
          </h2>
          <SectionDivider align="center" />
          <p className="mt-5 text-[15px] leading-[1.7] text-[#5A6876]">
            Especialidades orientadas a la prevención, el diagnóstico preciso y el seguimiento
            cercano. Selecciona cualquier servicio para conocer su preparación y agendar tu cita.
          </p>
        </div>

        {/* 3x2 grid with signature notched top tab matching screenshot 0003 */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-14">
          {SERVICES.map((service: ServiceItem) => {
            const Icon = serviceIcons[service.iconName];
            return (
              <article
                key={service.id}
                className="group relative bg-[#1F3344] hover:bg-[#192A38] text-white px-7 pt-14 pb-8 text-center transition-colors duration-200 flex flex-col items-center cursor-pointer"
                onClick={() => onSelectService(service.id)}
              >
                {/* Signature notched icon tab echoing screenshot 0003 */}
                <div
                  className="absolute -top-7 left-1/2 -translate-x-1/2 h-16 w-16 bg-[#1F3344] group-hover:bg-[#F82454] border-t-2 border-[#F82454] flex items-center justify-center transition-colors duration-200"
                  aria-hidden="true"
                >
                  <Icon
                    className="h-7 w-7 text-[#F82454] group-hover:text-white transition-colors duration-200"
                    strokeWidth={1.7}
                  />
                </div>

                <h3 className="text-[19px] font-bold text-white mb-2.5 tracking-tight">
                  {service.title}
                </h3>

                <p className="text-[14px] leading-[1.65] text-slate-300 mb-5 flex-1">
                  {service.shortDesc}
                </p>

                <p className="text-[12px] text-slate-400 tabular-nums mb-5">
                  <span>{service.duration}</span>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span>{service.fee}</span>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span>{service.modality}</span>
                </p>

                <div className="flex items-center justify-center gap-4 pt-4 border-t border-white/10 w-full">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(service.id);
                    }}
                    className="text-[12.5px] font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Ver detalle
                  </button>
                  <span className="text-white/25" aria-hidden="true">
                    |
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookService(service.id);
                    }}
                    className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#F82454] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Agendar</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
