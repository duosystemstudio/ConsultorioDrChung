import { ShieldCheck, FileText, Lock, ArrowRight } from 'lucide-react';
import { SectionDivider } from './BrandMark';

interface AboutSectionProps {
  onOpenBooking: () => void;
  onOpenSchedule: () => void;
}

export function AboutSection({ onOpenBooking, onOpenSchedule }: AboutSectionProps) {
  return (
    <section id="sobre-nosotros" className="bg-white border-b border-slate-100">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        {/* Left editorial visual panel combining Dr. Chung heritage framing + key standards */}
        <div className="bg-[#EEF1F4] relative min-h-[340px] lg:min-h-[420px] flex items-center justify-center p-8 sm:p-12 overflow-hidden">
          <div className="max-w-md w-full grid grid-cols-12 gap-4 items-center">
            <div className="col-span-5 border border-slate-300 bg-white p-2 shadow-sm">
              <div className="aspect-[3/4] overflow-hidden bg-[#1F3344]">
                <img
                  src="/src/assets/images/dr_chung_scrubs_entry_1798040068165.jpg"
                  alt="Dr. Chung con uniforme quirúrgico verde en la entrada del salón de operaciones"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="col-span-7 space-y-3">
              <div className="bg-white p-4 border border-slate-200">
                <div className="flex items-start gap-3">
                  <Lock className="h-5 w-5 text-[#F82454] shrink-0 mt-0.5" strokeWidth={1.9} />
                  <div>
                    <p className="text-[14px] font-bold text-[#1F3344] leading-snug">
                      Privacidad digital
                    </p>
                    <p className="text-[12.5px] text-[#5A6876] mt-0.5 leading-snug">
                      Expediente e informes manejados con estricta reserva médica.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 border border-slate-200">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-[#F82454] shrink-0 mt-0.5" strokeWidth={1.9} />
                  <div>
                    <p className="text-[14px] font-bold text-[#1F3344] leading-snug">
                      Historia clara
                    </p>
                    <p className="text-[12.5px] text-[#5A6876] mt-0.5 leading-snug">
                      Indicaciones detalladas por escrito después de cada cita.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#1F3344] p-4 text-white">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#F82454] shrink-0 mt-0.5" strokeWidth={1.9} />
                  <div>
                    <p className="text-[14px] font-bold text-white leading-snug">
                      Criterio clínico
                    </p>
                    <p className="text-[12.5px] text-slate-300 mt-0.5 leading-snug">
                      CMP 018492 · Más de 30 años guiando decisiones de salud.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right content column matching reference screenshot 0002 */}
        <div className="flex items-center px-6 sm:px-12 lg:px-16 py-14 lg:py-20 bg-white">
          <div className="max-w-xl">
            <h2 className="text-[28px] sm:text-[32px] font-bold text-[#1F3344] tracking-tight leading-tight">
              Calidad y confidencialidad
            </h2>
            <SectionDivider align="left" />

            <p className="mt-6 text-[15.5px] leading-[1.75] text-[#5A6876]">
              <strong className="font-semibold text-[#1F3344]">CONSULTORIODRCHUNG</strong> nace con
              un propósito claro: acercar la seriedad médica y la calidez de una consulta personal a
              una experiencia digital ágil, segura y puntual.
            </p>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5A6876]">
              Cada paciente cuenta con tiempo real para ser escuchada, recibir respuestas directas
              sin tecnicismos innecesarios y programar sus controles o teleconsultas en línea con
              confirmación inmediata.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 bg-[#F82454] hover:bg-[#D91B47] text-white text-[13px] font-bold uppercase tracking-wider px-6 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Reservar primera visita</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenSchedule}
                className="text-[13.5px] font-semibold text-[#1F3344] hover:text-[#F82454] underline underline-offset-4 decoration-[#F82454]/50 transition-colors cursor-pointer whitespace-nowrap"
              >
                Ver horarios de atención
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
