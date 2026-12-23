import { Calendar, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking: (preselectedServiceId?: string, preselectedDoctorId?: string) => void;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onOpenBooking, onNavigate }: HeroSectionProps) {

  return (
    <section
      id="inicio"
      className="relative bg-[#1F3344] overflow-hidden min-h-[520px] lg:min-h-[600px] flex items-center"
    >
      {/* Full-bleed background photograph matching reference screenshot 0001 mood */}
      <img
        src="/src/assets/images/hero_bg_drchung_embroidered_1798042360543.jpg"
        alt="Dr. Chung atendiendo a una paciente en consulta"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-[70%_25%] pointer-events-none select-none"
      />

      {/* Measured dark slate-blue contrast scrim: strong behind left text, clear on the right over Dr. Chung */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(22, 38, 52, 0.84) 0%, rgba(31, 51, 68, 0.62) 48%, rgba(22, 38, 52, 0.22) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial proposition column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <p className="text-[13px] font-medium tracking-wider uppercase text-white/75 mb-4">
              Consultorio Digital · Dr. Chung - Ciudad de Panamá, Panamá
            </p>

            <h1
              className="text-[clamp(2.4rem,4.8vw,3.9rem)] font-extrabold leading-[1.06] tracking-tight mb-5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="text-[#F82454]">CUIDADO</span>{' '}
              <span className="text-white">MÉDICO</span>
              <span className="block text-white mt-1">CONFIABLE</span>
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.68] text-slate-200 max-w-xl mx-auto lg:mx-0 mb-8">
              Décadas de experiencia clínica respaldadas ahora por una agenda digital moderna.
              Reserva tu consulta presencial o por teleconsulta con el Dr. Chung en menos de un
              minuto, sin filas y con total confidencialidad.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <button
                type="button"
                onClick={() => onOpenBooking('consultas', 'dr-chung')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#F82454] hover:bg-[#D91B47] text-white text-[13.5px] font-bold tracking-wider uppercase px-8 py-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Calendar className="h-4 w-4" strokeWidth={2.2} />
                <span>Agendar Cita Ahora</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('servicios')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/35 hover:border-white hover:bg-white/10 text-white text-[13.5px] font-semibold tracking-wider uppercase px-7 py-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Nuestros Servicios</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Quiet unboxed proof figures adjacent to the claim */}
            <div className="pt-7 border-t border-white/15 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-[24px] sm:text-[28px] font-bold text-white leading-none tabular-nums">
                  +30
                </p>
                <p className="text-[12px] sm:text-[13px] text-slate-300 mt-1.5 leading-snug">
                  Años de trayectoria
                </p>
              </div>
              <div>
                <p className="text-[24px] sm:text-[28px] font-bold text-white leading-none tabular-nums">
                  +12,400
                </p>
                <p className="text-[12px] sm:text-[13px] text-slate-300 mt-1.5 leading-snug">
                  Consultas atendidas
                </p>
              </div>
              <div>
                <p className="text-[24px] sm:text-[28px] font-bold text-[#F82454] leading-none tabular-nums">
                  4.9 / 5
                </p>
                <p className="text-[12px] sm:text-[13px] text-slate-300 mt-1.5 leading-snug">
                  Valoración pacientes
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
