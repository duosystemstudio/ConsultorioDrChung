import { ShieldCheck, FileCheck2 } from 'lucide-react';
import { INSURANCE_PLANS } from '../data/clinicData';

interface InsuranceBannerProps {
  onOpenInsurance: () => void;
  onNavigateAbout: () => void;
}

export function InsuranceBanner({ onOpenInsurance, onNavigateAbout }: InsuranceBannerProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
      {/* Left crimson block matching screenshot 0004 */}
      <div className="bg-[#F82454] text-white px-6 sm:px-12 lg:px-16 py-14 lg:py-20 flex items-center justify-end">
        <div className="max-w-xl w-full lg:pr-4">
          <h2 className="text-[28px] sm:text-[32px] font-bold text-white tracking-tight">
            Nuestro seguro
          </h2>
          <p className="mt-4 text-[15px] leading-[1.75] text-white/95">
            Emitimos factura electrónica, informe médico y comprobantes detallados para que gestiones
            tu reembolso con rapidez ante las principales aseguradoras y EPS del país. Atención
            transparente desde el primer momento, sin cobros ocultos.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenInsurance}
              className="bg-[#1F3344] hover:bg-[#162532] text-white text-[12.5px] font-bold uppercase tracking-wider px-7 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              Planes de seguro
            </button>
            <button
              type="button"
              onClick={onNavigateAbout}
              className="bg-white hover:bg-slate-100 text-[#1F3344] text-[12.5px] font-bold uppercase tracking-wider px-7 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              Sobre nosotros
            </button>
          </div>
        </div>
      </div>

      {/* Right crisp structural panel summarizing coverage & insurers */}
      <div className="bg-[#F2F4F7] px-6 sm:px-12 lg:px-14 py-14 lg:py-20 flex items-center border-b border-slate-200">
        <div className="max-w-xl w-full">
          <div className="flex items-center gap-2.5 mb-5 text-[#1F3344]">
            <ShieldCheck className="h-5 w-5 text-[#F82454]" strokeWidth={2} />
            <p className="text-[14px] font-bold uppercase tracking-wider">
              Aseguradoras con documentación de reembolso
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {INSURANCE_PLANS.map((plan) => (
              <div
                key={plan.name}
                className="bg-white border border-slate-200 px-4 py-3.5 flex items-start gap-3"
              >
                <FileCheck2 className="h-4 w-4 text-[#F82454] shrink-0 mt-1" strokeWidth={2} />
                <div>
                  <p className="text-[14px] font-bold text-[#1F3344] leading-snug">{plan.name}</p>
                  <p className="text-[12.5px] text-[#5A6876] mt-0.5 leading-snug">{plan.mode}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
