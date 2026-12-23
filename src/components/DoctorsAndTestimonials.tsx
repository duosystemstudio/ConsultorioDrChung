import { useState } from 'react';
import { Star, Calendar, MessageSquarePlus, Quote, Stethoscope, Clock, Globe } from 'lucide-react';
import { DOCTORS, TestimonialItem } from '../data/clinicData';
import { SectionDivider } from './BrandMark';

interface DoctorsAndTestimonialsProps {
  testimonials: TestimonialItem[];
  onBookWithDoctor: (doctorId: string) => void;
  onOpenAddTestimonial: () => void;
}

type TestimonialFilter = 'Todos' | 'Consultas' | 'Prevención' | 'Fertilidad';

export function DoctorsAndTestimonials({
  testimonials,
  onBookWithDoctor,
  onOpenAddTestimonial,
}: DoctorsAndTestimonialsProps) {
  const [filter, setFilter] = useState<TestimonialFilter>('Todos');
  const [leadImgError, setLeadImgError] = useState(false);

  const leadDoctor = DOCTORS.find((d) => d.isLead) ?? DOCTORS[0];
  const associates = DOCTORS.filter((d) => d.id !== leadDoctor.id);

  const filteredTestimonials =
    filter === 'Todos'
      ? testimonials
      : testimonials.filter((item) => item.category === filter);

  return (
    <>
      {/* Nuestros médicos — Dr. Chung featured prominently with #F82454 hairline framing matching screenshot 0004 */}
      <section id="medicos" className="bg-white py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-[30px] sm:text-[34px] font-bold text-[#1F3344] tracking-tight">
              Nuestros médicos
            </h2>
            <SectionDivider align="center" />
            <p className="mt-5 text-[15px] leading-[1.7] text-[#5A6876]">
              Un equipo liderado por el Dr. Chung que combina experiencia clínica comprobada, ética
              profesional y atención humana en cada consulta.
            </p>
          </div>

          {/* Protagonist card: Dr. Chung */}
          <div className="mt-14 border border-[#F82454]/60 bg-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-4 bg-[#1F3344] overflow-hidden">
              <div className="aspect-[3/4] lg:aspect-auto lg:h-full w-full overflow-hidden">
                {!leadImgError ? (
                  <img
                    src="/src/assets/images/dr_chung_hospital_1798039588838.jpg"
                    alt="Dr. Chung con bata médica en hospital, Director Médico de CONSULTORIODRCHUNG"
                    referrerPolicy="no-referrer"
                    onError={() => setLeadImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="h-full min-h-[300px] flex items-center justify-center text-white text-3xl font-bold">
                    DC
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-8 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-[12.5px] font-medium text-[#F82454] uppercase tracking-wider mb-2">
                {leadDoctor.role}
              </p>
              <h3 className="text-[28px] sm:text-[32px] font-bold text-[#1F3344] tracking-tight leading-tight">
                {leadDoctor.name}
              </h3>
              <p className="mt-1.5 text-[13px] text-[#5A6876] tabular-nums">
                {leadDoctor.cmp} · {leadDoctor.experience}
              </p>

              <p className="mt-5 text-[15.5px] leading-[1.75] text-[#5A6876] max-w-2xl">
                {leadDoctor.bio}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200 text-[13.5px]">
                <div className="flex items-start gap-2.5">
                  <Stethoscope className="h-4 w-4 text-[#F82454] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#1F3344]">Enfoque principal</p>
                    <p className="text-[#5A6876] text-[12.5px] mt-0.5">
                      {leadDoctor.specialties.slice(0, 2).join(', ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#F82454] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#1F3344]">Disponibilidad</p>
                    <p className="text-[#5A6876] text-[12.5px] mt-0.5">{leadDoctor.schedule}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Globe className="h-4 w-4 text-[#F82454] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#1F3344]">Idiomas</p>
                    <p className="text-[#5A6876] text-[12.5px] mt-0.5">{leadDoctor.languages}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBookWithDoctor(leadDoctor.id)}
                  className="inline-flex items-center gap-2 bg-[#F82454] hover:bg-[#D91B47] text-white text-[13px] font-bold uppercase tracking-wider px-7 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Agendar con Dr. Chung</span>
                </button>
              </div>
            </div>
          </div>

          {/* Associate specialists: clean typographic cards matching crimson hairline border */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-7">
            {associates.map((doc) => (
              <article
                key={doc.id}
                className="border border-slate-200 hover:border-[#F82454]/70 transition-colors p-7 flex flex-col sm:flex-row gap-5 items-start bg-white"
              >
                <div
                  className="h-16 w-16 bg-[#1F3344] text-white font-bold text-lg flex items-center justify-center shrink-0 border-b-2 border-[#F82454]"
                  style={{ fontFamily: 'var(--font-display)' }}
                  aria-hidden="true"
                >
                  {doc.initials}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-[19px] font-bold text-[#1F3344] leading-tight">
                    {doc.name}
                  </h3>
                  <p className="text-[13px] text-[#F82454] font-medium mt-0.5">{doc.role}</p>
                  <p className="text-[12px] text-[#5A6876] mt-1 tabular-nums">
                    {doc.cmp} · {doc.experience}
                  </p>
                  <p className="text-[14px] leading-[1.65] text-[#5A6876] mt-3">{doc.bio}</p>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-[12px] text-[#5A6876]">{doc.schedule}</span>
                    <button
                      type="button"
                      onClick={() => onBookWithDoctor(doc.id)}
                      className="text-[12.5px] font-bold uppercase tracking-wider text-[#F82454] hover:text-[#1F3344] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Solicitar cita →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios de pacientes — claim-to-proof right beside doctors */}
      <section id="testimonios" className="bg-[#F7F8FA] py-20 lg:py-24 border-y border-slate-200/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-[30px] sm:text-[34px] font-bold text-[#1F3344] tracking-tight">
                Testimonios de pacientes
              </h2>
              <SectionDivider align="left" />
              <p className="mt-4 text-[15px] leading-[1.65] text-[#5A6876] max-w-xl">
                Experiencias verificadas de quienes confiaron su salud, controles preventivos y
                segunda opinión al equipo del Dr. Chung.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Interactive filter segmented buttons */}
              <div
                className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200"
                role="tablist"
                aria-label="Filtrar testimonios por especialidad"
              >
                {(['Todos', 'Consultas', 'Prevención', 'Fertilidad'] as TestimonialFilter[]).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={filter === tab}
                      onClick={() => setFilter(tab)}
                      className={`px-3.5 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        filter === tab
                          ? 'bg-[#1F3344] text-white'
                          : 'text-[#5A6876] hover:text-[#1F3344]'
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                onClick={onOpenAddTestimonial}
                className="inline-flex items-center gap-2 border border-[#F82454] text-[#F82454] hover:bg-[#F82454] hover:text-white text-[12.5px] font-bold uppercase tracking-wider px-4 py-2.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageSquarePlus className="h-4 w-4" />
                <span>Compartir opinión</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTestimonials.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5 text-[#F82454]" aria-label={`${item.rating} de 5 estrellas`}>
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-[#F82454]" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-slate-300" aria-hidden="true" />
                  </div>

                  <p className="text-[14.5px] leading-[1.7] text-[#334155]">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100">
                  <p className="text-[14.5px] font-bold text-[#1F3344]">{item.patientName}</p>
                  <p className="text-[12.5px] text-[#5A6876] mt-0.5">
                    <span>{item.service}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.date}</span>
                  </p>
                  <p className="text-[12px] font-medium text-[#F82454] mt-1.5">
                    Resultado: {item.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
