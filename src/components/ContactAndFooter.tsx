import { useState, FormEvent } from 'react';
import {
  Calendar,
  CalendarCheck,
  Building2,
  Mail,
  Phone,
  Clock,
  MessageCircle,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  HeartPulse,
  MapPin,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { BrandMark } from './BrandMark';

interface ContactAndFooterProps {
  onOpenBooking: () => void;
  onOpenSchedule: () => void;
  onNavigate: (sectionId: string) => void;
}

export function ContactAndFooter({
  onOpenBooking,
  onOpenSchedule,
  onNavigate,
}: ContactAndFooterProps) {
  // Contact form state (mirrors screenshot 0007)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSent, setFormSent] = useState(false);

  // Newsletter state
  const [newsEmail, setNewsEmail] = useState('');
  const [newsStatus, setNewsStatus] = useState<'idle' | 'error' | 'sent'>('idle');

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (name.trim().length < 2) {
      setFormError('Por favor ingresa tu nombre.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Ingresa un correo electrónico válido.');
      return;
    }
    if (message.trim().length < 10) {
      setFormError('Escribe un mensaje breve (mínimo 10 caracteres).');
      return;
    }
    if (captcha.trim() !== '7') {
      setFormError('Verifica el resultado de 3 + 4.');
      return;
    }
    if (!accepted) {
      setFormError('Debes aceptar la política de privacidad para enviar la consulta.');
      return;
    }

    setFormSent(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setCaptcha('');
    setAccepted(false);
  };

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsEmail.trim())) {
      setNewsStatus('error');
      return;
    }
    setNewsStatus('sent');
    setNewsEmail('');
  };

  return (
    <>
      {/* Split Schedule/CTA + Ubicación San Fernando band */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-y border-slate-200">
        <div className="lg:col-span-4 bg-[#F82454] px-6 sm:px-10 py-12 flex flex-col justify-center gap-4">
          <button
            type="button"
            onClick={onOpenSchedule}
            className="w-full bg-white hover:bg-slate-100 text-[#1F3344] text-[13px] font-bold uppercase tracking-wider py-4 px-5 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Calendar className="h-4 w-4 text-[#1F3344]" />
            <span>Nuestro horario</span>
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="w-full bg-[#1F3344] hover:bg-[#162532] text-white text-[13px] font-bold uppercase tracking-wider py-4 px-5 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Solicitar cita</span>
          </button>
        </div>

        <div className="lg:col-span-8 bg-white px-6 sm:px-10 lg:px-14 py-10 lg:py-12 flex items-center">
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="md:col-span-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-[#F82454]">
                <MapPin className="h-5 w-5 shrink-0" strokeWidth={2.2} />
                <span className="text-[13px] font-bold uppercase tracking-wider">Ubicación</span>
              </div>
              <h2
                className="text-[26px] sm:text-[30px] font-bold text-[#1F3344] leading-tight tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Consultorio Especializado San Fernando
              </h2>
              <p className="text-[16px] font-medium text-[#5A6876] leading-relaxed">
                Ciudad de Panamá, Panamá
              </p>
            </div>

            <div className="md:col-span-6 flex justify-center md:justify-end">
              <div className="w-full max-w-[300px] border border-slate-200 bg-white p-1.5 shadow-sm">
                <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100">
                  <img
                    src="/assets/aistudio/Sanfernando_54c4d092.png"
                    alt="Consultorio Especializado San Fernando en Ciudad de Panamá, Panamá"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contáctanos section matching screenshot 0007 */}
      <section id="contacto" className="bg-white py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left column: Crimson appointment bar + underline inquiry form */}
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full bg-[#F82454] hover:bg-[#D91B47] text-white text-[13.5px] font-bold uppercase tracking-wider py-4 px-6 inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer mb-10"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Solicitar cita aquí</span>
              </button>

              <h2 className="text-[28px] font-bold text-[#1F3344] tracking-tight mb-7">
                Otras consultas
              </h2>

              {formSent ? (
                <div className="bg-[#F7F8FA] border border-emerald-600/30 p-7">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-[18px] font-bold text-[#1F3344]">Mensaje recibido</h3>
                      <p className="text-[14.5px] text-[#5A6876] mt-1.5 leading-relaxed">
                        Gracias por escribir a CONSULTORIODRCHUNG. Nuestro equipo responderá tu
                        consulta dentro del siguiente horario hábil.
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormSent(false)}
                        className="mt-4 text-[13px] font-bold text-[#F82454] hover:text-[#1F3344] cursor-pointer"
                      >
                        Enviar otra consulta →
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6" noValidate>
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Nombre
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nombre"
                      className="w-full pb-3 pt-2 border-b border-slate-300 focus:border-[#F82454] focus:outline-none text-[15px] text-[#1F3344] placeholder:text-[#7A8794] bg-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Correo electrónico"
                      className="w-full pb-3 pt-2 border-b border-slate-300 focus:border-[#F82454] focus:outline-none text-[15px] text-[#1F3344] placeholder:text-[#7A8794] bg-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="sr-only">
                      Asunto
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Asunto"
                      className="w-full pb-3 pt-2 border-b border-slate-300 focus:border-[#F82454] focus:outline-none text-[15px] text-[#1F3344] placeholder:text-[#7A8794] bg-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Mensaje
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Mensaje"
                      className="w-full pb-3 pt-2 border-b border-slate-300 focus:border-[#F82454] focus:outline-none text-[15px] text-[#1F3344] placeholder:text-[#7A8794] bg-transparent resize-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-captcha" className="sr-only">
                      Verificación 3 más 4
                    </label>
                    <input
                      id="contact-captcha"
                      type="text"
                      inputMode="numeric"
                      value={captcha}
                      onChange={(e) => setCaptcha(e.target.value)}
                      placeholder="3 + 4 = ?"
                      className="w-full pb-3 pt-2 border-b border-slate-300 focus:border-[#F82454] focus:outline-none text-[15px] text-[#1F3344] placeholder:text-[#7A8794] bg-transparent tabular-nums"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-[13px] text-[#5A6876] cursor-pointer leading-relaxed">
                    <input
                      type="checkbox"
                      checked={accepted}
                      onChange={(e) => setAccepted(e.target.checked)}
                      className="mt-1 accent-[#F82454] h-4 w-4 shrink-0"
                    />
                    <span>
                      Acepto los Términos de Uso y la Política de Privacidad para el tratamiento
                      confidencial de mi consulta médica.
                    </span>
                  </label>

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 text-[13.5px] text-red-700 bg-red-50 border border-red-200 px-4 py-2.5"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="bg-[#1F3344] hover:bg-[#172734] text-white text-[13px] font-bold uppercase tracking-wider px-8 py-3.5 transition-colors cursor-pointer"
                  >
                    Enviar consulta
                  </button>
                </form>
              )}
            </div>

            {/* Right column: 5 circular dark slate icons echoing screenshot 0007 */}
            <div className="lg:col-span-5 space-y-6 lg:pt-2">
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-full bg-[#1F3344] text-white flex items-center justify-center shrink-0">
                  <Building2 className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-[#F82454]">Nuestras sedes</h3>
                  <p className="text-[14px] text-[#5A6876] mt-1 leading-relaxed">
                    {CLINIC_INFO.addressMain}
                  </p>
                  <p className="text-[14px] text-[#5A6876] mt-0.5 leading-relaxed">
                    {CLINIC_INFO.addressAlt}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-full bg-[#1F3344] text-white flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-[#F82454]">Correo electrónico</h3>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="block text-[14px] text-[#5A6876] hover:text-[#1F3344] mt-1 transition-colors"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-full bg-[#1F3344] text-white flex items-center justify-center shrink-0">
                  <Phone className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-[#F82454]">Central telefónica</h3>
                  <a
                    href="tel:+5072786604"
                    className="block text-[14px] text-[#5A6876] hover:text-[#1F3344] mt-1 tabular-nums transition-colors"
                  >
                    Panamá +507 278-6604
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-full bg-[#1F3344] text-white flex items-center justify-center shrink-0">
                  <Clock className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-[#F82454]">Nuestro horario</h3>
                  <p className="text-[14px] text-[#5A6876] mt-1 tabular-nums">
                    Lunes a Viernes · 12:00 PM – 6:00 PM
                  </p>
                  <p className="text-[14px] text-[#5A6876] mt-0.5">
                    Consultas y teleconsultas con previa cita
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-full bg-[#1F3344] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-[#F82454]">WhatsApp</h3>
                  <a
                    href="https://wa.me/50766754896"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-[14px] text-[#5A6876] hover:text-[#1F3344] mt-1 tabular-nums transition-colors"
                  >
                    Atención directa · +507 6675-4896
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Slate Footer matching screenshot 0006 */}
      <footer className="bg-[#1F3344] text-slate-300">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-14 pb-12">
          <div className="flex justify-center pb-10 border-b border-white/10">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('inicio');
              }}
              aria-label="Volver al inicio"
            >
              <BrandMark variant="dark" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pt-12">
            {/* Col 1: Sobre nosotros */}
            <div>
              <h3 className="text-[16px] font-bold text-white mb-2">Sobre nosotros</h3>
              <div className="flex items-center gap-1.5 mb-5" aria-hidden="true">
                <span className="h-4 w-4 rounded-full bg-[#F82454] inline-flex items-center justify-center">
                  <HeartPulse className="h-2.5 w-2.5 text-white" />
                </span>
                <span className="h-[1px] w-10 bg-[#F82454]" />
              </div>
              <p className="text-[13.5px] leading-[1.75] text-slate-300">
                CONSULTORIODRCHUNG ofrece atención médica especializada, prevención oportuna y
                agenda digital confidencial liderada por el Dr. Chung.
              </p>
            </div>

            {/* Col 2: Enlaces rápidos */}
            <div>
              <h3 className="text-[16px] font-bold text-white mb-2">Enlaces rápidos</h3>
              <div className="flex items-center gap-1.5 mb-5" aria-hidden="true">
                <span className="h-4 w-4 rounded-full bg-[#F82454] inline-flex items-center justify-center">
                  <HeartPulse className="h-2.5 w-2.5 text-white" />
                </span>
                <span className="h-[1px] w-10 bg-[#F82454]" />
              </div>
              <ul className="space-y-2.5 text-[13.5px]">
                {[
                  { id: 'inicio', label: 'Inicio' },
                  { id: 'sobre-nosotros', label: 'Sobre nosotros' },
                  { id: 'servicios', label: 'Nuestros servicios' },
                  { id: 'medicos', label: 'Nuestros médicos' },
                  { id: 'testimonios', label: 'Testimonios' },
                  { id: 'agenda', label: 'Agenda de citas' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.id)}
                      className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Promociones / Newsletter */}
            <div>
              <h3 className="text-[16px] font-bold text-white mb-2">Promociones</h3>
              <div className="flex items-center gap-1.5 mb-5" aria-hidden="true">
                <span className="h-4 w-4 rounded-full bg-[#F82454] inline-flex items-center justify-center">
                  <HeartPulse className="h-2.5 w-2.5 text-white" />
                </span>
                <span className="h-[1px] w-10 bg-[#F82454]" />
              </div>
              <p className="text-[13.5px] leading-[1.7] text-slate-300 mb-4">
                Recibe recordatorios de chequeos anuales y novedades del consultorio.
              </p>

              <form onSubmit={handleNewsletter} className="space-y-2.5" noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Correo electrónico
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsEmail}
                  onChange={(e) => {
                    setNewsEmail(e.target.value);
                    if (newsStatus !== 'idle') setNewsStatus('idle');
                  }}
                  placeholder="Correo electrónico"
                  className="w-full h-11 px-3.5 bg-transparent border border-white/40 text-white placeholder:text-slate-400 text-[13.5px] focus:border-[#F82454] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full h-11 bg-[#F82454] hover:bg-[#D91B47] text-white text-[12.5px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Suscribirse
                </button>
                {newsStatus === 'sent' && (
                  <p className="text-[12.5px] text-emerald-300">
                    Suscripción confirmada correctamente.
                  </p>
                )}
                {newsStatus === 'error' && (
                  <p className="text-[12.5px] text-red-300">
                    Ingresa un correo electrónico válido.
                  </p>
                )}
              </form>
            </div>

            {/* Col 4: Ponte en contacto */}
            <div>
              <h3 className="text-[16px] font-bold text-white mb-2">Ponte en contacto</h3>
              <div className="flex items-center gap-1.5 mb-5" aria-hidden="true">
                <span className="h-4 w-4 rounded-full bg-[#F82454] inline-flex items-center justify-center">
                  <HeartPulse className="h-2.5 w-2.5 text-white" />
                </span>
                <span className="h-[1px] w-10 bg-[#F82454]" />
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 bg-[#F82454] text-white flex items-center justify-center shrink-0">
                    <Building2 className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div className="text-[13px]">
                    <p className="font-bold text-white">Dirección de la clínica</p>
                    <p className="text-slate-300 mt-0.5 leading-snug">
                      {CLINIC_INFO.addressMain}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 bg-[#F82454] text-white flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div className="text-[13px]">
                    <p className="font-bold text-white">Centro de llamadas</p>
                    <a
                      href="tel:+5072786604"
                      className="block text-slate-300 hover:text-white mt-0.5 tabular-nums transition-colors"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 bg-[#F82454] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div className="text-[13px]">
                    <p className="font-bold text-white">WhatsApp</p>
                    <a
                      href={CLINIC_INFO.whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="block text-slate-300 hover:text-white mt-0.5 tabular-nums transition-colors"
                    >
                      {CLINIC_INFO.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 bg-[#F82454] text-white flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div className="text-[13px]">
                    <p className="font-bold text-white">Dirección de correo</p>
                    <p className="text-slate-300 mt-0.5 break-all">{CLINIC_INFO.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="bg-[#172734] border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px]">
            <p className="text-slate-300">
              © 2026 <span className="text-white font-semibold">CONSULTORIODRCHUNG</span>. Todos los
              derechos reservados.
            </p>

            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('inicio')}
                className="text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                Inicio
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sobre-nosotros')}
                className="text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                Sobre nosotros
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contacto')}
                className="text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                Contáctanos
              </button>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Subir al inicio de la página"
                className="h-9 w-9 bg-[#F82454] hover:bg-[#D91B47] text-white inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <ChevronUp className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
