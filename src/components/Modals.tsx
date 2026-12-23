import { useEffect, useState, FormEvent, ReactNode } from 'react';
import {
  X,
  Check,
  Search,
  Calendar,
  Clock,
  ShieldCheck,
  ArrowRight,
  Star,
} from 'lucide-react';
import {
  ServiceItem,
  ArticleItem,
  SERVICES,
  ARTICLES,
  DOCTORS,
  CLINIC_INFO,
  INSURANCE_PLANS,
  TestimonialItem,
  AppointmentRecord,
} from '../data/clinicData';
import { AppointmentScheduler } from './AppointmentScheduler';

interface BaseModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  maxWidth?: string;
}

export function BaseModal({
  open,
  onClose,
  title,
  children,
  maxWidth = 'max-w-2xl',
}: BaseModalProps) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1C27]/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] bg-white border border-slate-200 shadow-2xl flex flex-col animate-modal-reveal`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#1F3344] text-white flex items-center justify-between gap-4 shrink-0">
          <h2 className="text-[18px] font-bold text-white leading-snug">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="h-9 w-9 inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

/* Service Detail Modal */
export function ServiceDetailModal({
  service,
  onClose,
  onBookService,
}: {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceId: string) => void;
}) {
  return (
    <BaseModal
      open={Boolean(service)}
      onClose={onClose}
      title={service ? service.title : 'Servicio'}
      maxWidth="max-w-xl"
    >
      {service && (
        <div className="space-y-5">
          <p className="text-[13px] text-[#5A6876] tabular-nums">
            <span>Duración: {service.duration}</span>
            <span aria-hidden="true"> · </span>
            <span>Modalidad: {service.modality}</span>
            <span aria-hidden="true"> · </span>
            <span className="font-semibold text-[#F82454]">Tarifa: {service.fee}</span>
          </p>

          <p className="text-[15px] leading-[1.7] text-[#334155]">{service.fullDesc}</p>

          <div className="bg-[#F7F8FA] border border-slate-200 p-5">
            <h3 className="text-[13.5px] font-bold uppercase tracking-wider text-[#1F3344] mb-3">
              Preparación recomendada
            </h3>
            <ul className="space-y-2">
              {service.preparation.map((step) => (
                <li key={step} className="flex items-start gap-2.5 text-[14px] text-[#5A6876]">
                  <Check className="h-4 w-4 text-[#F82454] shrink-0 mt-1" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 border border-slate-300 text-[#1F3344] text-[13px] font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cerrar
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookService(service.id);
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#F82454] hover:bg-[#D91B47] text-white text-[13px] font-bold uppercase tracking-wider px-6 py-3 transition-colors cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              <span>Agendar este servicio</span>
            </button>
          </div>
        </div>
      )}
    </BaseModal>
  );
}

/* Article Reader Modal */
export function ArticleModal({
  article,
  onClose,
  onBookRelated,
}: {
  article: ArticleItem | null;
  onClose: () => void;
  onBookRelated: (serviceId: string) => void;
}) {
  return (
    <BaseModal
      open={Boolean(article)}
      onClose={onClose}
      title={article ? article.title : 'Artículo'}
      maxWidth="max-w-2xl"
    >
      {article && (
        <article className="space-y-5">
          <p className="text-[13px] text-[#5A6876]">
            <span>{article.author}</span>
            <span aria-hidden="true"> / </span>
            <span>{article.category}</span>
            <span aria-hidden="true"> / </span>
            <span className="tabular-nums">{article.date}</span>
            <span aria-hidden="true"> / </span>
            <span>{article.readTime}</span>
          </p>

          <div className="space-y-4 text-[15.5px] leading-[1.78] text-[#334155]">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[13px] text-[#5A6876]">
              ¿Tienes dudas sobre este tema? Conversa directamente con nuestro equipo.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookRelated(article.relatedServiceId);
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#F82454] hover:bg-[#D91B47] text-white text-[12.5px] font-bold uppercase tracking-wider px-5 py-3 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Agendar consulta</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>
      )}
    </BaseModal>
  );
}

/* Search Modal */
export function SearchModal({
  open,
  onClose,
  onSelectService,
  onSelectArticle,
  onBookDoctor,
}: {
  open: boolean;
  onClose: () => void;
  onSelectService: (id: string) => void;
  onSelectArticle: (article: ArticleItem) => void;
  onBookDoctor: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const matchingServices = SERVICES.filter(
    (s) => !q || s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q)
  );
  const matchingDoctors = DOCTORS.filter(
    (d) => !q || d.name.toLowerCase().includes(q) || d.role.toLowerCase().includes(q)
  );
  const matchingArticles = ARTICLES.filter(
    (a) => !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
  );

  return (
    <BaseModal open={open} onClose={onClose} title="Buscar en CONSULTORIODRCHUNG" maxWidth="max-w-xl">
      <div className="space-y-5">
        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca servicios, Dr. Chung, Papanicolau, teleconsulta..."
            className="w-full h-12 pl-10 pr-4 border border-slate-300 text-[14.5px] text-[#1F3344] focus:border-[#F82454] focus:outline-none"
          />
        </div>

        <div className="space-y-4">
          {matchingServices.length > 0 && (
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#F82454] mb-2">
                Servicios
              </p>
              <div className="divide-y divide-slate-100 border border-slate-200">
                {matchingServices.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectService(svc.id);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span className="font-semibold text-[14px] text-[#1F3344]">{svc.title}</span>
                    <span className="text-[12px] text-[#5A6876] tabular-nums">{svc.fee}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingDoctors.length > 0 && (
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#F82454] mb-2">
                Médicos
              </p>
              <div className="divide-y divide-slate-100 border border-slate-200">
                {matchingDoctors.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookDoctor(doc.id);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="block font-semibold text-[14px] text-[#1F3344]">
                      {doc.name}
                    </span>
                    <span className="block text-[12px] text-[#5A6876]">{doc.role}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingArticles.length > 0 && (
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#F82454] mb-2">
                Publicaciones
              </p>
              <div className="divide-y divide-slate-100 border border-slate-200">
                {matchingArticles.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectArticle(art);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="block font-semibold text-[14px] text-[#1F3344]">
                      {art.title}
                    </span>
                    <span className="block text-[12px] text-[#5A6876]">{art.category}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingServices.length === 0 &&
            matchingDoctors.length === 0 &&
            matchingArticles.length === 0 && (
              <p className="text-center py-6 text-[14px] text-[#5A6876]">
                No encontramos resultados para “{query}”.
              </p>
            )}
        </div>
      </div>
    </BaseModal>
  );
}

/* Quick Booking Modal */
export function QuickBookingModal({
  open,
  onClose,
  appointments,
  onCreateAppointment,
  onCancelAppointment,
  initialServiceId,
  initialDoctorId,
}: {
  open: boolean;
  onClose: () => void;
  appointments: AppointmentRecord[];
  onCreateAppointment: (record: AppointmentRecord) => void;
  onCancelAppointment: (id: string) => void;
  initialServiceId?: string;
  initialDoctorId?: string;
}) {
  return (
    <BaseModal
      open={open}
      onClose={onClose}
      title="Agendar cita en CONSULTORIODRCHUNG"
      maxWidth="max-w-3xl"
    >
      <AppointmentScheduler
        appointments={appointments}
        onCreateAppointment={onCreateAppointment}
        onCancelAppointment={onCancelAppointment}
        initialServiceId={initialServiceId}
        initialDoctorId={initialDoctorId}
        compact
      />
    </BaseModal>
  );
}

/* Schedule Modal */
export function ScheduleModal({
  open,
  onClose,
  onOpenBooking,
}: {
  open: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}) {
  return (
    <BaseModal open={open} onClose={onClose} title="Horario de atención" maxWidth="max-w-lg">
      <div className="space-y-5">
        <div className="divide-y divide-slate-200 border border-slate-200">
          {CLINIC_INFO.scheduleDetailed.map((row) => (
            <div key={row.day} className="px-4 py-3.5 flex items-center justify-between gap-4">
              <span className="font-semibold text-[14px] text-[#1F3344]">{row.day}</span>
              <span className="text-[14px] text-[#5A6876] tabular-nums">{row.hours}</span>
            </div>
          ))}
        </div>

        <p className="text-[13.5px] text-[#5A6876] flex items-start gap-2">
          <Clock className="h-4 w-4 text-[#F82454] shrink-0 mt-0.5" />
          <span>{CLINIC_INFO.addressMain}</span>
        </p>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenBooking();
          }}
          className="w-full bg-[#F82454] hover:bg-[#D91B47] text-white text-[13px] font-bold uppercase tracking-wider py-3.5 transition-colors cursor-pointer"
        >
          Reservar cita en este horario
        </button>
      </div>
    </BaseModal>
  );
}

/* Insurance Modal */
export function InsuranceModal({
  open,
  onClose,
  onOpenBooking,
}: {
  open: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}) {
  return (
    <BaseModal
      open={open}
      onClose={onClose}
      title="Planes de seguro y reembolsos"
      maxWidth="max-w-xl"
    >
      <div className="space-y-5">
        <p className="text-[14.5px] text-[#5A6876] leading-relaxed">
          Entregamos comprobante electrónico, informe médico firmado y detalle de procedimientos
          para facilitar tu trámite de reembolso en las siguientes aseguradoras:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {INSURANCE_PLANS.map((plan) => (
            <div key={plan.name} className="border border-slate-200 p-4 bg-[#F7F8FA]">
              <p className="font-bold text-[14px] text-[#1F3344] flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#F82454] shrink-0" />
                <span>{plan.name}</span>
              </p>
              <p className="text-[12.5px] text-[#5A6876] mt-1">{plan.mode}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenBooking();
          }}
          className="w-full bg-[#1F3344] hover:bg-[#172734] text-white text-[13px] font-bold uppercase tracking-wider py-3.5 transition-colors cursor-pointer"
        >
          Agendar cita con comprobante
        </button>
      </div>
    </BaseModal>
  );
}

/* Add Testimonial Modal */
export function AddTestimonialModal({
  open,
  onClose,
  onAddTestimonial,
}: {
  open: boolean;
  onClose: () => void;
  onAddTestimonial: (item: TestimonialItem) => void;
}) {
  const [patientName, setPatientName] = useState('');
  const [category, setCategory] = useState<'Consultas' | 'Prevención' | 'Fertilidad'>('Consultas');
  const [service, setService] = useState('Consulta integral');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (patientName.trim().length < 3) {
      setError('Ingresa tu nombre.');
      return;
    }
    if (quote.trim().length < 18) {
      setError('Comparte una breve reseña de al menos 18 caracteres.');
      return;
    }
    const newItem: TestimonialItem = {
      id: `user-${Date.now()}`,
      patientName: patientName.trim(),
      category,
      service: service.trim() || 'Consulta médica',
      date: 'Diciembre de 2026',
      rating,
      outcome: 'Experiencia compartida por paciente',
      quote: quote.trim(),
    };
    onAddTestimonial(newItem);
    setPatientName('');
    setQuote('');
    setRating(5);
    setError('');
    onClose();
  };

  return (
    <BaseModal open={open} onClose={onClose} title="Compartir tu experiencia" maxWidth="max-w-lg">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="rev-name" className="block text-[13px] font-semibold text-[#1F3344] mb-1.5">
            Tu nombre
          </label>
          <input
            id="rev-name"
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Ej. Carolina Torres"
            className="w-full h-11 px-3.5 border border-slate-300 text-[14px] text-[#1F3344] focus:border-[#F82454] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="rev-cat" className="block text-[13px] font-semibold text-[#1F3344] mb-1.5">
              Área
            </label>
            <select
              id="rev-cat"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as 'Consultas' | 'Prevención' | 'Fertilidad')
              }
              className="w-full h-11 px-3 border border-slate-300 text-[14px] text-[#1F3344] focus:border-[#F82454] focus:outline-none bg-white"
            >
              <option value="Consultas">Consultas</option>
              <option value="Prevención">Prevención</option>
              <option value="Fertilidad">Fertilidad</option>
            </select>
          </div>

          <div>
            <label htmlFor="rev-svc" className="block text-[13px] font-semibold text-[#1F3344] mb-1.5">
              Atención recibida
            </label>
            <input
              id="rev-svc"
              type="text"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full h-11 px-3.5 border border-slate-300 text-[14px] text-[#1F3344] focus:border-[#F82454] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <span className="block text-[13px] font-semibold text-[#1F3344] mb-1.5">
            Calificación
          </span>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                aria-label={`${value} estrellas`}
                className="p-1 cursor-pointer"
              >
                <Star
                  className={`h-6 w-6 ${
                    value <= rating ? 'text-[#F82454] fill-[#F82454]' : 'text-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="rev-quote" className="block text-[13px] font-semibold text-[#1F3344] mb-1.5">
            Tu comentario
          </label>
          <textarea
            id="rev-quote"
            rows={4}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="Cuéntanos brevemente cómo fue tu experiencia con el Dr. Chung y el sistema de citas..."
            className="w-full p-3.5 border border-slate-300 text-[14px] text-[#1F3344] focus:border-[#F82454] focus:outline-none resize-none"
          />
        </div>

        {error && <p className="text-[13px] text-red-700">{error}</p>}

        <button
          type="submit"
          className="w-full bg-[#F82454] hover:bg-[#D91B47] text-white text-[13px] font-bold uppercase tracking-wider py-3.5 transition-colors cursor-pointer"
        >
          Publicar testimonio
        </button>
      </form>
    </BaseModal>
  );
}
